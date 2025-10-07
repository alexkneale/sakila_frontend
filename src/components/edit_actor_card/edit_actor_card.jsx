import "./edit_actor_card.css";
import { useState } from "react";

export default function EditActorForm({ refreshPage, id, toggleIsEditing }) {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [filmIds, setFilmIds] = useState("");

    const [msg, setMsg] = useState(null);

    async function handleSubmit(e) {
        e.preventDefault();
        setMsg(null);

        const payload = {
            first_name: firstName,
            last_name: lastName,
            film_ids:
                filmIds !== ""
                    ? filmIds.split(",").map((n) => parseInt(n.trim()))
                    : "",
        };

        Object.keys(payload).forEach((k) => {
            if (payload[k] === "") {
                delete payload[k];
            }
        });
        if (payload.film_ids && payload.film_ids.includes(NaN)) {
            setMsg(`Error, only numbers allowed in Film Ids`);
            return;
        }

        try {
            const res = await fetch(`http://127.0.0.1:5000/api/actors/${id}`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            });

            if (res.ok) {
                const data = await res.json();
                setMsg(`Actor edited with id: ${data.actor_id}`);
                setFirstName("");
                setLastName("");
                setFilmIds("");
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
            <h2>Optionally edit any of the following:</h2>
            <div className="form-example">
                <label htmlFor="first_name">Enter first name: </label>
                <input
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    type="text"
                    name="first_name"
                    id="first_name"
                />
            </div>
            <div className="form-example">
                <label htmlFor="last_name">Enter last name: </label>
                <input
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    type="text"
                    name="last_name"
                    id="last_name"
                />
            </div>
            {/* "film_ids":[1,2,3,4,5,6,7,8,9,10,11,12,13] */}
            <div className="form-example">
                <label htmlFor="film_ids">
                    Enter ids of films they've starred in, separated by commas
                    (eg 1,2,4)
                </label>
                <input
                    value={filmIds}
                    onChange={(e) => setFilmIds(e.target.value)}
                    type="text"
                    name="film_ids"
                    id="film_ids"
                />
            </div>
            <div className="form-example">
                <input type="submit" value="Edit Actor" />
            </div>
            {msg && <p>{msg}</p>}
        </form>
    );
}
