package main

import (
	"encoding/json"
	"log"
	"net/http"
	"strings"
)

type Product struct {
	ID       string `json:"id"`
	Name     string `json:"name"`
	Price    int    `json:"price"`
	Category string `json:"category"`
	Image    string `json:"image"`
	Discount int    `json:"discount"`
}

type Coupon struct {
	Code     string `json:"code"`
	Type     string `json:"type"`
	Value    int    `json:"value"`
	MinTotal int    `json:"min_total"`
}

type Promotion struct {
	ID        string `json:"id"`
	Title     string `json:"title"`
	Subtitle  string `json:"subtitle"`
	Badge     string `json:"badge"`
	Color     string `json:"color"`
	ProductID string `json:"product_id,omitempty"`
}

var products = []Product{
	{"bar-pro", "LED-балка «Сигнал-Про»", 12900, "bar", "images/product-2.png", 15},
	{"flash-m", "Проблесковый маячок «Сигнал-М»", 4500, "flash", "images/product-1.png", 0},
	{"sound-1", "Система оповещения «Спасатель-1»", 12900, "sound", "images/product-2.png", 10},
	{"sos", "Аварийный знак «SOS»", 1200, "sign", "images/product-4.png", 20},
	{"kit-4", "Комплект проблесковых огней", 8700, "flash", "images/product-3.png", 0},
	{"bar-orange", "LED-балка оранжевая", 15900, "bar", "images/product-2.png", 5},
}

var coupons = []Coupon{
	{"SAVE10", "percent", 10, 0},
	{"SAVE20", "percent", 20, 10000},
	{"FIRE500", "fixed", 500, 3000},
	{"RESCUE1000", "fixed", 1000, 20000},
}

var promotions = []Promotion{
	{"promo-1", "Чёрная пятница", "Скидки до 30% на LED-балки", "-30%", "orange", "bar-pro"},
	{"promo-2", "Новичкам", "Промокод SAVE10 на первый заказ", "-10%", "blue", ""},
	{"promo-3", "Бесплатная доставка", "При заказе от 20 000 ₽", "FREE", "green", ""},
}

func cors(next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "*")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")
		if r.Method == "OPTIONS" {
			w.WriteHeader(200)
			return
		}
		next(w, r)
	}
}

func writeJSON(w http.ResponseWriter, status int, data interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	json.NewEncoder(w).Encode(data)
}

func handleProducts(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, 200, products)
}

func handlePromotions(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, 200, promotions)
}

func handleApplyCoupon(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" {
		writeJSON(w, 405, map[string]string{"error": "method not allowed"})
		return
	}
	var req struct {
		Code  string `json:"code"`
		Total int    `json:"total"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeJSON(w, 400, map[string]string{"error": "invalid json"})
		return
	}
	code := strings.ToUpper(strings.TrimSpace(req.Code))
	var found *Coupon
	for i := range coupons {
		if coupons[i].Code == code {
			found = &coupons[i]
			break
		}
	}
	if found == nil {
		writeJSON(w, 200, map[string]interface{}{
			"valid": false, "message": "Промокод не найден",
		})
		return
	}
	if req.Total < found.MinTotal {
		writeJSON(w, 200, map[string]interface{}{
			"valid":   false,
			"message": "Минимальная сумма для купона: " + money(found.MinTotal),
		})
		return
	}
	var discount int
	if found.Type == "percent" {
		discount = req.Total * found.Value / 100
	} else {
		discount = found.Value
	}
	writeJSON(w, 200, map[string]interface{}{
		"valid":    true,
		"code":     found.Code,
		"type":     found.Type,
		"value":    found.Value,
		"discount": discount,
		"message":  "Промокод применён",
	})
}

func money(v int) string {
	if v == 0 {
		return "0 ₽"
	}
	s := ""
	digits := ""
	for v > 0 {
		digits = string(rune('0'+v%10)) + digits
		v /= 10
	}
	for i, d := range digits {
		if i > 0 && (len(digits)-i)%3 == 0 {
			s += " "
		}
		s += string(d)
	}
	return s + " ₽"
}

func handleChat(w http.ResponseWriter, r *http.Request) {
	if r.Method != "POST" {
		writeJSON(w, 405, map[string]string{"error": "method not allowed"})
		return
	}
	var req struct {
		Message string `json:"message"`
	}
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		writeJSON(w, 400, map[string]string{"error": "invalid json"})
		return
	}
	msg := strings.ToLower(req.Message)
	var answer string

	switch {
	case strings.Contains(msg, "доставк"):
		answer = "Доставка по Москве — 500 ₽. По России — от 800 ₽. При заказе от 20 000 ₽ доставка по Москве бесплатно."
	case strings.Contains(msg, "оплат"):
		answer = "Принимаем карты, наличные при получении и оплату по счёту для юрлиц."
	case strings.Contains(msg, "гарант"):
		answer = "Гарантия 24 месяца на всё оборудование. Сервис и замена при браке."
	case strings.Contains(msg, "скидк") || strings.Contains(msg, "промокод"):
		answer = "Активные промокоды: SAVE10 (10%), SAVE20 (20% от 10 000 ₽), FIRE500 (500 ₽ от 3 000 ₽), RESCUE1000 (1000 ₽ от 20 000 ₽)."
	case strings.Contains(msg, "маяч") || strings.Contains(msg, "мигал"):
		answer = "У нас есть LED-балки, проблесковые маячки, комплекты. Рекомендую LED-балку «Сигнал-Про» — 12 сегментов, 6 режимов."
	case strings.Contains(msg, "установк") || strings.Contains(msg, "монтаж"):
		answer = "Помогаем с монтажом. Большинство моделей идут с креплением и проводкой."
	case strings.Contains(msg, "адрес") || strings.Contains(msg, "где вы"):
		answer = "Мы находимся: г. Москва, ул. Спасателей, д. 12. Пн–Пт 9:00–19:00, Сб 10:00–16:00."
	case strings.Contains(msg, "цена") || strings.Contains(msg, "стоим"):
		answer = "Цены от 1 200 ₽ до 15 900 ₽. Скажите, что ищете — подскажу точнее."
	case strings.Contains(msg, "привет") || strings.Contains(msg, "здравств"):
		answer = "Здравствуйте! Я онлайн-консультант ЭФБОСПАС. Чем могу помочь?"
	case strings.Contains(msg, "спасибо"):
		answer = "Всегда рад помочь! Если появятся вопросы — пишите."
	default:
		answer = "Уточните: вас интересует доставка, оплата, товары, гарантия или промокоды?"
	}

	writeJSON(w, 200, map[string]string{"answer": answer})
}

func main() {
	http.HandleFunc("/api/products", cors(handleProducts))
	http.HandleFunc("/api/promotions", cors(handlePromotions))
	http.HandleFunc("/api/apply-coupon", cors(handleApplyCoupon))
	http.HandleFunc("/api/chat", cors(handleChat))

	fs := http.FileServer(http.Dir("../"))
	http.Handle("/", fs)

	log.Println("ЭФБОСПАС сервер: http://localhost:8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}