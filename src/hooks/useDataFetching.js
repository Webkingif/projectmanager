import { useState, useEffect } from "react";

function useDataFetching(dataSource) {
    // const [loading, setLoading] = useState(false)
    const [data, setData] = useState([]);

    useEffect(() => {

        setData(dataSource)
    }, [dataSource])
    return [data]
}

export default useDataFetching;