from math import ceil
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)


COMPLETE_TYPES = {
    "italiano": {
        "label": "Italiano",
        "image": "img/italiano.jpg",
        "ingredients": {
            "pan_hotdog_un": 1,
            "vienesa_un": 1,
            "tomate_g": 60,
            "palta_g": 70,
            "mayonesa_g": 20,
        },
    },
    "completo": {
        "label": "Completo",
        "image": "img/completo.jpg",
        "ingredients": {
            "pan_hotdog_un": 1,
            "vienesa_un": 1,
            "tomate_g": 50,
            "chucrut_g": 40,
            "mayonesa_g": 20,
            "americana_g": 20,
        },
    },
    "vienesa_queso": {
        "label": "Vienesa con Queso",
        "image": "img/vienesa_queso.jpg",
        "ingredients": {
            "pan_hotdog_un": 1,
            "vienesa_un": 1,
            "queso_laminas_un": 1,
            "mayonesa_g": 10,
        },
    },
}


INGREDIENT_LABELS = {
    "pan_hotdog_un": "Panes de hot dog",
    "vienesa_un": "Vienesas",
    "tomate_g": "Tomate",
    "palta_g": "Palta",
    "mayonesa_g": "Mayonesa",
    "queso_laminas_un": "Queso laminado",
    "chucrut_g": "Chucrut",
    "americana_g": "Salsa americana",
}


BUY_LINKS = {
    "pan_hotdog_un": {
        "jumbo": "https://www.jumbo.cl/busqueda?ft=pan%20hot%20dog",
        "lider": "https://www.lider.cl/supermercado/search?query=pan%20hot%20dog",
    },
    "vienesa_un": {
        "jumbo": "https://www.jumbo.cl/busqueda?ft=vienesas",
        "lider": "https://www.lider.cl/supermercado/search?query=vienesas",
    },
    "tomate_g": {
        "jumbo": "https://www.jumbo.cl/busqueda?ft=tomate",
        "lider": "https://www.lider.cl/supermercado/search?query=tomate",
    },
    "palta_g": {
        "jumbo": "https://www.jumbo.cl/busqueda?ft=palta",
        "lider": "https://www.lider.cl/supermercado/search?query=palta",
    },
    "mayonesa_g": {
        "jumbo": "https://www.jumbo.cl/busqueda?ft=mayonesa",
        "lider": "https://www.lider.cl/supermercado/search?query=mayonesa",
    },
    "queso_laminas_un": {
        "jumbo": "https://www.jumbo.cl/busqueda?ft=queso%20laminado",
        "lider": "https://www.lider.cl/supermercado/search?query=queso%20laminado",
    },
    "chucrut_g": {
        "jumbo": "https://www.jumbo.cl/busqueda?ft=chucrut",
        "lider": "https://www.lider.cl/supermercado/search?query=chucrut",
    },
    "americana_g": {
        "jumbo": "https://www.jumbo.cl/busqueda?ft=salsa%20americana",
        "lider": "https://www.lider.cl/supermercado/search?query=salsa%20americana",
    },
}


def to_int(value, default=0):
    try:
        if value is None or value == "":
            return default
        return int(float(value))
    except (TypeError, ValueError):
        return default


def round_for_shopping(key, value):
    if key.endswith("_un"):
        return int(ceil(value))

    if key.endswith("_g"):
        return int(ceil(value / 10.0) * 10)

    return value


def ingredient_unit_label(key):
    if key.endswith("_un"):
        return "un"
    if key.endswith("_g"):
        return "g"
    return ""


def per_person_value(total_count, participants):
    if participants <= 0:
        return 0
    return round(total_count / participants, 2)


def compute_totals(participants, italianos, completos, vienesa_queso):
    totals_by_complete = {
        "italiano": italianos,
        "completo": completos,
        "vienesa_queso": vienesa_queso,
    }

    ingredient_totals = {}

    for complete_type, total_count in totals_by_complete.items():
        recipe = COMPLETE_TYPES[complete_type]["ingredients"]

        for ingredient_key, amount_per_unit in recipe.items():
            ingredient_totals[ingredient_key] = ingredient_totals.get(ingredient_key, 0) + (
                total_count * amount_per_unit
            )

    rounded_ingredients = {}
    for key, value in ingredient_totals.items():
        if value > 0:
            rounded_ingredients[key] = round_for_shopping(key, value)

    total_completos = sum(totals_by_complete.values())

    completos_por_persona = {
        "italiano": {
            "label": "Italianos",
            "value": per_person_value(italianos, participants),
        },
        "completo": {
            "label": "Completos",
            "value": per_person_value(completos, participants),
        },
        "vienesa_queso": {
            "label": "Con Queso",
            "value": per_person_value(vienesa_queso, participants),
        },
    }

    return {
        "total_people": participants,
        "total_completos": total_completos,
        "totals_by_complete": {
            key: {
                "label": COMPLETE_TYPES[key]["label"],
                "count": value,
                "image": COMPLETE_TYPES[key]["image"],
            }
            for key, value in totals_by_complete.items()
            if value > 0
        },
        "completos_por_persona": completos_por_persona,
        "ingredients": {
            key: {
                "label": INGREDIENT_LABELS.get(key, key),
                "amount": value,
                "unit": ingredient_unit_label(key),
                "links": BUY_LINKS.get(key, {}),
            }
            for key, value in rounded_ingredients.items()
        },
    }


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/calculate", methods=["POST"])
def calculate():
    payload = request.get_json(force=True)

    participants = to_int(payload.get("participants"), 0)
    italianos = to_int(payload.get("italianos"), 0)
    completos = to_int(payload.get("completos"), 0)
    vienesa_queso = to_int(payload.get("vienesa_queso"), 0)

    result = compute_totals(
        participants=participants,
        italianos=italianos,
        completos=completos,
        vienesa_queso=vienesa_queso,
    )
    return jsonify(result)


if __name__ == "__main__":
    app.run(debug=True)