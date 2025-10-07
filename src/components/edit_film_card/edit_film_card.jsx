import "./edit_film_card.css";
import { useState } from "react";

export default function EditFilmCard({ refreshPage, id, toggleIsEditing }) {
    const [description, setDescription] = useState("");
    const [languageId, setLanguageId] = useState("");
    const [length, setLength] = useState("");
    const [originalLanguageId, setOriginalLanguageId] = useState("");
    const [rating, setRating] = useState("");
    const [releaseYear, setReleaseYear] = useState("");
    const [rentalDuration, setRentalDuration] = useState("");
    const [rentalRate, setRentalRate] = useState("");
    const [replacementCost, setReplacementCost] = useState("");
    const [specialFeatures, setSpecialFeatures] = useState("");
    const [title, setTitle] = useState("");
    const [actorIds, setActorIds] = useState("");

    const [msg, setMsg] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        setMsg(null);

        const payload = {
            title: title,
            description: description,
            release_year: releaseYear,
            language_id: languageId,
            original_language_id: originalLanguageId,
            rental_duration: rentalDuration,
            rental_rate: rentalRate,
            length: length,
            replacement_cost: replacementCost,
            rating: rating,
            special_features: specialFeatures,
            actor_ids:
                actorIds !== ""
                    ? actorIds.split(",").map((n) => parseInt(n.trim()))
                    : "",
        };

        Object.keys(payload).forEach((k) => {
            if (payload[k] == "") {
                delete payload[k];
            }
        });

        if (payload.actor_ids && payload.actor_ids.includes(NaN)) {
            setMsg(`Error, only numbers allowed in Actor Ids`);
            return;
        }

        try {
            const res = await fetch(`http://127.0.0.1:5000/api/films/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                const data = await res.json();
                setMsg(`Film created with id: ${data.film_id}`);
                setDescription(null);
                setLanguageId(null);
                setLength(null);
                setOriginalLanguageId(null);
                setRating(null);
                setReleaseYear(null);
                setRentalDuration(null);
                setRentalRate(null);
                setReplacementCost(null);
                setSpecialFeatures(null);
                setTitle(null);

                setActorIds(null);
                refreshPage();
                toggleIsEditing();
            } else {
                const err = await res
                    .json()
                    .catch(() => ({ message: res.statusText }));
                setMsg(`Error ${res.status}: ${JSON.stringify(err)}`);
            }
        } catch (err) {
            setMsg(`Network error: ${err.message}`);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="form-example">
            <div className="form-example">
                <label htmlFor="title">Enter title: </label>
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    type="text"
                    name="title"
                    id="title"
                />
            </div>

            <div className="form-example">
                <label htmlFor="description">Enter description: </label>
                <input
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    type="text"
                    name="description"
                    id="description"
                />
            </div>

            <div className="form-example">
                <label htmlFor="release_year">Enter release year: </label>
                <input
                    value={releaseYear}
                    onChange={(e) => setReleaseYear(e.target.value)}
                    type="text"
                    name="release_year"
                    id="release_year"
                />
            </div>

            <div className="form-example">
                <label htmlFor="language_id">Enter language id: </label>
                <input
                    value={languageId}
                    onChange={(e) => setLanguageId(e.target.value)}
                    type="number"
                    min="1"
                    name="language_id"
                    id="language_id"
                />
            </div>

            <div className="form-example">
                <label htmlFor="original_language_id">
                    Enter original language id:
                </label>
                <input
                    value={originalLanguageId}
                    onChange={(e) => setOriginalLanguageId(e.target.value)}
                    type="number"
                    name="original_language_id"
                    id="original_language_id"
                />
            </div>

            <div className="form-example">
                <label htmlFor="rental_duration">Enter rental duration: </label>
                <input
                    value={rentalDuration}
                    onChange={(e) => setRentalDuration(e.target.value)}
                    type="number"
                    min="1"
                    name="rental_duration"
                    id="rental_duration"
                />
            </div>

            <div className="form-example">
                <label htmlFor="rental_rate">Enter rental rate: </label>
                <input
                    value={rentalRate}
                    onChange={(e) => setRentalRate(e.target.value)}
                    type="text"
                    name="rental_rate"
                    id="rental_rate"
                />
            </div>

            <div className="form-example">
                <label htmlFor="length">Enter length: </label>
                <input
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    type="number"
                    min="1"
                    name="length"
                    id="length"
                />
            </div>

            <div className="form-example">
                <label htmlFor="replacement_cost">
                    Enter replacement cost:
                </label>
                <input
                    value={replacementCost}
                    onChange={(e) => setReplacementCost(e.target.value)}
                    type="text"
                    name="replacement_cost"
                    id="replacement_cost"
                />
            </div>

            <div className="form-example">
                <label htmlFor="rating">Enter rating:</label>
                <input
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    type="text"
                    name="rating"
                    id="rating"
                />
            </div>

            <div className="form-example">
                <label htmlFor="special_features">
                    Enter special features:
                </label>
                <input
                    value={specialFeatures}
                    onChange={(e) => setSpecialFeatures(e.target.value)}
                    type="text"
                    name="special_features"
                    id="special_features"
                />
            </div>

            {/* "film_ids":[1,2,3,4,5,6,7,8,9,10,11,12,13] */}
            <div className="form-example">
                <label htmlFor="actor_ids">
                    Enter ids of actors that star in this film, separated by
                    commas (eg 1,2,4)
                </label>
                <input
                    value={actorIds}
                    onChange={(e) => setActorIds(e.target.value)}
                    type="text"
                    name="actor_ids"
                    id="actor_ids"
                />
            </div>
            <div className="form-example">
                <input type="submit" value="Edit Film" />
            </div>
            {msg && <p>{msg}</p>}
        </form>
    );
}
