const FullWatchlistGrid = ({watchlist}) => {
    return (
        <div className="fullWatchlist">
            <div className="title">
                <h2>Coin Watchlist</h2>
            </div>
            <div className="watchlistGrid">
                <table>
                    <thead>
                        <tr>
                            <th>id</th>
                            <th>name</th>
                            <th>price</th>
                            <th>24h change</th>
                            <th>marketCap</th>
                        </tr>
                    </thead>
                    <tbody>
                        {watchlist.map(({id, name, price, change_24h, marketCap}) => (
                            <tr>
                                <td>{id}</td>
                                <td>{name}</td>
                                <td>{price}</td>
                                <td>{change_24h}</td>
                                <td>{marketCap}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default FullWatchlistGrid;