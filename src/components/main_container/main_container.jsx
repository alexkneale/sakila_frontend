import { ThemeContext, PageContext, NestedContext } from "../../context";
import { useContext, useEffect, useState } from "react";
import Card from "../card/card";
import LinkButtons from "../link_buttons/link_buttons";
import MainMenuButtons from "../main_menu_buttons/main_menu_buttons";

import CreateActorForm from "../create_actor_form/create_actor_form";
import CreateFilmForm from "../create_film_form/create_film_form";
export default function MainContainer() {
    const { theme, setTheme } = useContext(ThemeContext);
    const { pageNumber, setPageNumber } = useContext(PageContext);
    const { nested, setNested } = useContext(NestedContext);

    const [allData, setAllData] = useState({});
    const [actorFilmData, setActorFilmData] = useState([]);
    const [linkName, setLinkName] = useState(null);
    const [refreshKey, setRefreshKey] = useState(0); // <-- new trigger

    useEffect(() => {
        async function fetchData() {
            try {
                let response;
                if (nested) {
                    response = await fetch(
                        `http://127.0.0.1:5000/api/${theme}${nested}?page=${pageNumber}&per_page=10`
                    );
                } else {
                    response = await fetch(
                        `http://127.0.0.1:5000/api/${theme}?page=${pageNumber}&per_page=10`
                    );
                }
                if (!response.ok) {
                    // check that (if we're on last page) we haven't deleted all cards (move to previous page)
                    setPageNumber((prev) => prev - 1);
                    return;
                }

                const result = await response.json();
                setAllData(result);
                // console.log(allData);
                setActorFilmData(result.actors || result.films);
            } catch (err) {
                console.error("Failed to fetch: ", err);
            }
        }
        fetchData();
    }, [theme, pageNumber, nested, refreshKey]);

    // callback function passed to each card
    function handleLinkClick(newTheme, newNested) {
        setTheme(newTheme);
        setPageNumber(1); // reset page
        setNested(newNested);
        const newLinkName = newTheme === "actors" ? "films" : "actors";
        setLinkName(newLinkName);
        // fetch data again automatically since useEffect depends on theme
        // console.log("Clicked link:", newUrl);
    }

    // callback function passed to main menu buttons
    function handleMainMenuClick(newTheme) {
        setTheme(newTheme);
        setPageNumber(1); // reset page
        setNested(null);
        const newLinkName = newTheme === "actors" ? "films" : "actors";
        setLinkName(newLinkName);
        // fetch data again automatically since useEffect depends on theme
        // console.log("Clicked link:", newUrl);
    }

    // callback function passed to each toggle page number button
    function handlePageLinkClick(newPageNumber) {
        setPageNumber(newPageNumber);
    }

    function refreshPage() {
        setRefreshKey((prev) => prev + 1);
    }

    if (nested) {
        return (
            <div>
                <h1>IMDB</h1>
                <h2>
                    {linkName} for {theme} with ID: {nested.split("/")[1]}
                </h2>
                <div>
                    {theme && (
                        <MainMenuButtons
                            key="mainMenu"
                            onLinkClick={handleMainMenuClick}
                        />
                    )}
                </div>

                <div>
                    {allData.pagination &&
                        actorFilmData.map((item) => (
                            <Card
                                key={item.id || item.actor_id || item.film_id}
                                item={item}
                                onLinkClick={handleLinkClick}
                                refreshPage={refreshPage}
                            />
                        ))}
                </div>
                <div>
                    <CreateActorForm />
                </div>
                <div>
                    <h3>Page {pageNumber}</h3>
                    {allData.pagination && (
                        <LinkButtons
                            key="pagination"
                            pagination={allData.pagination}
                            onLinkClick={handlePageLinkClick}
                        />
                    )}
                </div>
            </div>
        );
    } else {
        return (
            <div>
                <h1>IMDB</h1>
                <h2> All {theme}</h2>
                <div>
                    {theme && (
                        <MainMenuButtons
                            key="mainMenu"
                            onLinkClick={handleMainMenuClick}
                        />
                    )}
                </div>

                <div>
                    {actorFilmData.map((item) => (
                        <Card
                            key={item.id || item.actor_id || item.film_id}
                            item={item}
                            onLinkClick={handleLinkClick}
                            refreshPage={refreshPage}
                        />
                    ))}
                </div>
                <div>
                    <CreateActorForm refreshPage={refreshPage} />
                </div>
                <div>
                    <CreateFilmForm refreshPage={refreshPage} />
                </div>
                <div>
                    <h3>Page {pageNumber}</h3>
                    {allData.pagination && (
                        <LinkButtons
                            key="pagination"
                            pagination={allData.pagination}
                            onLinkClick={handlePageLinkClick}
                        />
                    )}
                </div>
            </div>
        );
    }
}
