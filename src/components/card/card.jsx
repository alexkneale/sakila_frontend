import { useContext, useEffect, useState } from "react";
import { ThemeContext, PageContext, NestedContext } from "../../context";
import EditActorForm from "../edit_actor_card/edit_actor_card";
import EditFilmCard from "../edit_film_card/edit_film_card";
export default function Card({ item, onLinkClick, refreshPage }) {
    const { theme, setTheme } = useContext(ThemeContext);

    const { _links: actorsFilmsLink, ...vals } = item;

    const [isEditing, setIsEditing] = useState(false);

    const keyValuePairs = Object.entries(vals);

    const newTheme = actorsFilmsLink.films ? "actors" : "films";
    const linkName = newTheme === "actors" ? "films" : "actors";
    const id = vals.film_id || vals.actor_id;

    const newNested = `/${id}/${linkName}`;

    async function deleteRequest() {
        try {
            const response = await fetch(
                `http://127.0.0.1:5000/api/${theme}/${id}`,
                {
                    method: "DELETE",
                    headers: {
                        "Content-type": "application/json",
                    },
                }
            );
            if (!response.ok) {
                // server responded with 4xx or 5xx
                if (response.status === 500) {
                    console.error(
                        "Cannot delete item — foreign key constraint prevents deletion."
                    );
                    alert(
                        "Cannot delete item — foreign key constraint prevents deletion."
                    );
                } else {
                    console.error(
                        `Delete failed with status ${response.status}: ${response.statusText}`
                    );
                }
                // stop before calling refresh
                return;
            }

            // if all good
            console.log("Item deleted successfully.");
            refreshPage();
        } catch (err) {
            // only network-level issues (e.g. no connection) reach here
            console.error("Network error while attempting to delete:", err);
        }
    }

    function toggleIsEditing() {
        setIsEditing(!isEditing);
    }

    return (
        <div
            style={{
                border: "1px solid #ccc",
                padding: "10px",
                margin: "10px",
            }}
        >
            {keyValuePairs.map(([key, val]) => (
                <p key={key}>
                    {key} : {val}
                </p>
            ))}
            {actorsFilmsLink && actorsFilmsLink[linkName] && (
                <button onClick={() => onLinkClick(newTheme, newNested)}>
                    View related {linkName}
                </button>
            )}
            <button
                style={{
                    color: "red",
                }}
                onClick={() => deleteRequest()}
            >
                Delete
            </button>
            <button onClick={() => setIsEditing((prev) => !prev)}>
                {isEditing ? "Cancel" : "Edit"}
            </button>
            {isEditing && theme === "actors" && (
                <EditActorForm
                    refreshPage={refreshPage}
                    id={id}
                    toggleIsEditing={toggleIsEditing}
                />
            )}
            {isEditing && theme === "films" && (
                <EditFilmCard
                    refreshPage={refreshPage}
                    id={id}
                    toggleIsEditing={toggleIsEditing}
                />
            )}
        </div>
    );
}
