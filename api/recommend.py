from http.server import BaseHTTPRequestHandler
import json

PRODUCTS = {
    "wheat": [
        {"name": "Pioneer P3502 Hybrid Seeds", "brand": "Pioneer", "category": "Seeds", "price": "₹1,200/kg"},
        {"name": "Crystal DAP Fertilizer", "brand": "Crystal", "category": "Fertilizers", "price": "₹1,350/bag"},
        {"name": "Crystal NPK 19:19:19", "brand": "Crystal", "category": "Fertilizers", "price": "₹450/bag"},
        {"name": "Crystal Zinc Sulphate", "brand": "Crystal", "category": "Fertilizers", "price": "₹320/bag"},
        {"name": "Bayer Confidor Insecticide", "brand": "Bayer", "category": "Pesticides", "price": "₹520/bottle"},
        {"name": "Bayer Nativo Fungicide", "brand": "Bayer", "category": "Pesticides", "price": "₹780/bottle"},
    ],
    "rice": [
        {"name": "Crystal NPK 19:19:19", "brand": "Crystal", "category": "Fertilizers", "price": "₹450/bag"},
        {"name": "Crystal Zinc Sulphate", "brand": "Crystal", "category": "Fertilizers", "price": "₹320/bag"},
        {"name": "Bayer Solomon Insecticide", "brand": "Bayer", "category": "Pesticides", "price": "₹650/bottle"},
        {"name": "Bayer Nativo Fungicide", "brand": "Bayer", "category": "Pesticides", "price": "₹780/bottle"},
    ],
    "maize": [
        {"name": "Pioneer Maize Seeds P3396", "brand": "Pioneer", "category": "Seeds", "price": "₹850/kg"},
        {"name": "Crystal NPK 19:19:19", "brand": "Crystal", "category": "Fertilizers", "price": "₹450/bag"},
        {"name": "Bayer Confidor Insecticide", "brand": "Bayer", "category": "Pesticides", "price": "₹520/bottle"},
    ],
    "mustard": [
        {"name": "Pioneer Mustard Seeds 45S46", "brand": "Pioneer", "category": "Seeds", "price": "₹680/kg"},
        {"name": "Crystal DAP Fertilizer", "brand": "Crystal", "category": "Fertilizers", "price": "₹1,350/bag"},
        {"name": "Bayer Nativo Fungicide", "brand": "Bayer", "category": "Pesticides", "price": "₹780/bottle"},
    ],
    "vegetables": [
        {"name": "Crystal NPK 19:19:19", "brand": "Crystal", "category": "Fertilizers", "price": "₹450/bag"},
        {"name": "Bayer Confidor Insecticide", "brand": "Bayer", "category": "Pesticides", "price": "₹520/bottle"},
        {"name": "Bayer Nativo Fungicide", "brand": "Bayer", "category": "Pesticides", "price": "₹780/bottle"},
    ]
}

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
            
            crop = body.get('crop', '').lower().strip()
            
            # Map Hindi crop names
            crop_map = {
                'गेहूं': 'wheat', 'gehun': 'wheat',
                'धान': 'rice', 'dhan': 'rice', 'paddy': 'rice',
                'मक्का': 'maize', 'makka': 'maize', 'corn': 'maize',
                'सरसों': 'mustard', 'sarson': 'mustard',
                'सब्ज़ियाँ': 'vegetables', 'sabzi': 'vegetables',
            }
            
            crop = crop_map.get(crop, crop)
            
            if crop in PRODUCTS:
                recommendations = PRODUCTS[crop]
                message = f"Here are recommended products for {crop} farming:"
            else:
                recommendations = []
                message = f"No specific recommendations found for '{crop}'. Please visit our store or call 9927584247 for personalized advice."
            
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(json.dumps({
                'crop': crop,
                'message': message,
                'recommendations': recommendations,
                'shop': {
                    'name': 'Shivansh Krashi Seva Kendra',
                    'owner': 'Suresh Chand Sharma',
                    'phone': '9927584247'
                }
            }).encode())
            
        except Exception as e:
            self.send_response(500)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(json.dumps({'error': str(e)}).encode())
