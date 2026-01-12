async function deleteTaskAPI(taskId, handleResponse, handleError, setLoading) {
    setLoading(true);
    try {
        const baseUrl = import.meta.env.VITE_APP_API_BASE_URL;

        const endPoint = `/api/v2/task/${taskId}`;

        const url = new URL(endPoint, baseUrl);

        const response = await fetch(url, {
            method: "DELETE",
        })

        const jsonData = await response.json();

        if(!response.ok){
            const errorMessage = jsonData.message || "Unknown Error Occured"
            throw new Error(errorMessage)
        }
        handleResponse(jsonData)
    } catch (error) {
        handleError(error.message)
    }
    finally{
        setLoading(false)
    }
}
export default deleteTaskAPI;