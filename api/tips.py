from http.server import BaseHTTPRequestHandler
import json
import random

TIPS = [
    {
        "title": "Wheat Sowing Season",
        "tip": "Best time to sow wheat in North India is mid-October to late November. Use Pioneer hybrid seeds for maximum yield.",
        "category": "Seasonal"
    },
    {
        "title": "Soil Testing Reminder",
        "tip": "Always test soil pH and nutrients before every season. Maintain pH between 6.0-7.5 for optimal growth.",
        "category": "Seasonal"
    },
    {
        "title": "Zinc Deficiency Alert",
        "tip": "Yellowing between leaf veins? Apply Crystal Zinc Sulphate at 25 kg/hectare. Common in rice-wheat rotations.",
        "category": "Fertilizer"
    },
    {
        "title": "Evening Spraying",
        "tip": "Always spray pesticides in evening hours (after 4 PM) for maximum effectiveness and minimum evaporation.",
        "category": "Pest Control"
    },
    {
        "title": "Water Management",
        "tip": "For rice: maintain 2-3 cm standing water. For wheat: irrigate at crown root, tillering, and grain filling stages.",
        "category": "Seasonal"
    },
    {
        "title": "Fertilizer Timing",
        "tip": "Apply DAP at sowing, NPK at 30 days, and Urea at 45-50 days for wheat. Don't skip the schedule!",
        "category": "Fertilizer"
    },
    {
        "title": "Organic Matter",
        "tip": "Add 5-10 tonnes of well-decomposed FYM per hectare before sowing. It improves soil health dramatically.",
        "category": "Fertilizer"
    },
    {
        "title": "Pest Monitoring",
        "tip": "Check fields weekly for pest signs. Early detection = less chemical use = more profit. Use pheromone traps for moths.",
        "category": "Pest Control"
    }
]

class handler(BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def do_GET(self):
        try:
            # Return a random daily tip
            daily_tip = random.choice(TIPS)
            
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(json.dumps({
                'daily_tip': daily_tip,
                'all_tips': TIPS,
                'shop': {
                    'name': 'Shivansh Krashi Seva Kendra',
                    'phone': '9927584247'
                }
            }).encode())
            
        except Exception as e:
            self.send_response(500)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            self.wfile.write(json.dumps({'error': str(e)}).encode())
