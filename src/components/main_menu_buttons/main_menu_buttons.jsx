export default function MainMenuButtons({ onLinkClick }) {
    return (
        <div>
            <button onClick={() => onLinkClick("actors")}>All Actors</button>
            <button onClick={() => onLinkClick("films")}>All Films</button>
        </div>
    );
}
