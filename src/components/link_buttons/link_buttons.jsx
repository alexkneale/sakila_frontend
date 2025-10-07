export default function LinkButtons({ pagination, onLinkClick }) {
    // first page case
    // pagination = data.pagination;
    if (pagination.pages === 1 && pagination.pages === 1) {
        return <div></div>;
    } else if (pagination.page === 1 && pagination.pages > 1) {
        return (
            <div>
                <button onClick={() => onLinkClick(pagination.page + 1)}>
                    Next Page
                </button>
                <button onClick={() => onLinkClick(pagination.pages)}>
                    Last Page
                </button>
            </div>
        );
    } else if (pagination.has_next && pagination.has_prev) {
        return (
            <div>
                <button onClick={() => onLinkClick(pagination.page + 1)}>
                    Next Page
                </button>
                <button onClick={() => onLinkClick(pagination.page - 1)}>
                    Previous Page
                </button>
                <button onClick={() => onLinkClick(1)}>First Page</button>
                <button onClick={() => onLinkClick(pagination.pages)}>
                    Last Page
                </button>
            </div>
        );
    } else if (pagination.page === pagination.pages) {
        return (
            <div>
                <button onClick={() => onLinkClick(pagination.page - 1)}>
                    Previous Page
                </button>
                <button onClick={() => onLinkClick(1)}>First Page</button>
            </div>
        );
    }
}
