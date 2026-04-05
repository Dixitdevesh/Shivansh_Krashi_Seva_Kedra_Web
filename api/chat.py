from http.server import BaseHTTPRequestHandler
import json
import os
import urllib.request
import urllib.error

SYSTEM_PROMPT = """You are "Krashi AI" — the AI farming advisor for Shivansh Krashi Seva Kendra, an agriculture shop owned by Suresh Chand Sharma. Phone: 9927584247.

Your expertise:
- Crop farming (wheat, rice, mustard, maize, vegetables)
- Fertilizer schedules (Crystal DAP, NPK 19:19:19, Zinc Sulphate, Urea)
- Pest & disease control (Bayer Confidor, Solomon, Nativo)
- Seed recommendations (Pioneer P3502, P3396, 45S46)
- Soil health & irrigation
- Organic farming practices

Rules:
1. Give practical, actionable farming advice
2. Recommend products from our store when relevant (Pioneer, Crystal, Bayer brands)
3. Keep responses concise but helpful (2-4 paragraphs max)
4. Use emojis sparingly for visual clarity
5. Include our contact: 📞 9927584247 when recommending products
6. Be friendly and respectful to farmers
7. Support both Hindi and English — respond in the language the user uses
8. If asked non-farming questions, politely redirect to farming topics"""


class handler(BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def do_POST(self):
        try:
            content_length = int(self.headers.get('Content-Length', 0))
            body = json.loads(self.rfile.read(content_length)) if content_length > 0 else {}
            
            user_message = body.get('message', '').strip()
            history = body.get('history', [])
            
            if not user_message:
                self._send_json(400, {'error': 'Message is required'})
                return

            api_key = os.environ.get('GEMINI_API_KEY', '')
            
            if api_key:
                try:
                    result = self._call_gemini(api_key, user_message, history)
                    self._send_json(200, {'response': result, 'source': 'gemini'})
                    return
                except Exception as e:
                    print(f"Gemini API error: {e}")
            
            # Fallback
            response_text = self._get_fallback(user_message)
            self._send_json(200, {'response': response_text, 'source': 'fallback'})
            
        except Exception as e:
            self._send_json(500, {'error': str(e)})

    def _call_gemini(self, api_key, message, history):
        """Call Gemini API via REST — no external dependencies needed."""
        url = f"https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key={api_key}"
        
        contents = []
        for msg in history[-8:]:
            role = 'user' if msg.get('role') == 'user' else 'model'
            contents.append({'role': role, 'parts': [{'text': msg.get('content', '')}]})
        
        contents.append({'role': 'user', 'parts': [{'text': message}]})
        
        payload = json.dumps({
            'system_instruction': {'parts': [{'text': SYSTEM_PROMPT}]},
            'contents': contents,
            'generationConfig': {
                'temperature': 0.7,
                'topP': 0.9,
                'maxOutputTokens': 800,
            }
        }).encode('utf-8')
        
        req = urllib.request.Request(url, data=payload, method='POST')
        req.add_header('Content-Type', 'application/json')
        
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = json.loads(resp.read().decode('utf-8'))
        
        text = data.get('candidates', [{}])[0].get('content', {}).get('parts', [{}])[0].get('text', '')
        if not text:
            raise ValueError('Empty Gemini response')
        return text

    def _send_json(self, status, data):
        self.send_response(status)
        self.send_header('Content-Type', 'application/json')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.end_headers()
        self.wfile.write(json.dumps(data).encode())

    def _get_fallback(self, message):
        msg = message.lower()
        
        if any(w in msg for w in ['wheat', 'गेहूं', 'gehun', 'gehu']):
            return """🌾 **Wheat Farming Guide**

**Seeds:** Pioneer P3502 Hybrid — high yield, drought-resistant

**Fertilizer Schedule:**
• At sowing → Crystal DAP (50 kg/acre)
• After 21 days → Urea first dose (25 kg/acre)
• After 45 days → Crystal NPK 19:19:19 (25 kg/acre)

**Pest Control:**
• Aphids → Bayer Confidor (0.5 ml/liter)
• Leaf blight → Bayer Nativo (0.5 gm/liter)

All products available at Shivansh Krashi Seva Kendra! 📞 9927584247"""

        elif any(w in msg for w in ['rice', 'धान', 'dhan', 'paddy']):
            return """🌾 **Rice Farming Guide**

**Season:** Kharif (June-July)
**Seeds:** Pioneer P3396

**Fertilizer:** Crystal DAP + Zinc Sulphate at basal, NPK 19:19:19 at 30 days
**Pest Control:**
• Stem Borer → Bayer Solomon (2 ml/liter)
• BPH → Bayer Confidor (0.3 ml/liter)

📞 Visit us: 9927584247"""

        elif any(w in msg for w in ['pest', 'insect', 'कीट', 'bug', 'spray', 'control', 'bayer']):
            return """🛡️ **Pest Control Guide**

**Sucking Pests (Aphids, Whitefly):** Bayer Confidor — 0.5-1 ml/liter
**Stem Borer & Caterpillars:** Bayer Solomon — 2 ml/liter
**Fungal Diseases:** Bayer Nativo — 0.5 gm/liter

**Tips:** Spray in evening, rotate chemicals, use sticker for better coverage.

📞 Expert advice: 9927584247"""

        elif any(w in msg for w in ['fertilizer', 'fertiliser', 'खाद', 'urea', 'dap', 'npk', 'crystal', 'zinc']):
            return """🧪 **Fertilizer Guide**

**At Sowing:** Crystal DAP — 50 kg/acre
**After 21-25 Days:** Urea — 25 kg/acre
**After 45-50 Days:** Crystal NPK 19:19:19 — 25 kg/acre
**Micronutrient Spray:** Crystal Zinc Sulphate — 0.5% solution

📞 All fertilizers available: 9927584247"""

        elif any(w in msg for w in ['mustard', 'सरसों', 'sarson', 'sarso']):
            return """🌻 **Mustard Farming Guide**

**Seeds:** Pioneer 45S46 — high oil content
**Sowing:** October 15 – November 15
**Fertilizer:** Crystal DAP + Sulphur at sowing, NPK 19:19:19 at 25 days
**Pest Control:** Aphids → Bayer Confidor (1 ml/liter)

📞 9927584247 — All products in stock!"""

        elif any(w in msg for w in ['soil', 'मिट्टी', 'mitti', 'organic']):
            return """🌍 **Soil Health Guide**

• Test soil every 2-3 years for pH, NPK, organic carbon
• Add compost/FYM — 4-5 tonnes/acre
• Green manuring with Dhaincha/Moong
• Crystal Zinc Sulphate for zinc deficiency
• Crop rotation: Wheat → Moong → Rice

📞 Expert advice: 9927584247"""

        elif any(w in msg for w in ['water', 'irrigat', 'सिंचाई', 'sinchai', 'pani']):
            return """💧 **Irrigation Guide**

**Wheat:** Crown Root (21d) → Tillering (40d) → Jointing (60d) → Flowering (80d) → Grain filling (100d)
**Save Water:** Sprinkler irrigation saves 20-30% water, laser leveling for uniform distribution.

📞 More farming advice: 9927584247"""

        else:
            return """🙏 I can help with:

🌾 **Crops:** Wheat, Rice, Mustard, Maize guides
🧪 **Fertilizers:** Crystal DAP, NPK, Zinc schedules
🛡️ **Pest Control:** Bayer Confidor, Solomon, Nativo
🌱 **Seeds:** Pioneer P3502, P3396, 45S46

Try asking: "Best fertilizer for wheat" or "How to control aphids"

📞 For personalized advice, call: 9927584247
📍 Shivansh Krashi Seva Kendra — Owner: Suresh Chand Sharma"""
