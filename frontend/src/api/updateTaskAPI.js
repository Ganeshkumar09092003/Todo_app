async function updateTaskAPI(values, taskId, handleResponse, handleError, setLoading) {
    setLoading(true);
    try {
        const baseUrl = import.meta.env.VITE_APP_API_BASE_URL;

        const endPoint = `/api/v2/task/${taskId}`;

        const url = new URL(endPoint, baseUrl);

        const requestBody = JSON.stringify({
            title: values.taskTitle,
            description: values.taskDescription,
            due_date: values.taskDueDate?.toISOString(),
        })
        const response = await fetch(url, {
            method: "PUT",
            headers: {
                "Content-Type" : "application/json"
            },
            body: requestBody,
        })

        const jsonData = await response.json();

        if(!response.ok){
            const errorMessage = jsonData.message || "Unknown error occured"
            throw new Error(errorMessage)
        }
        handleResponse(jsonData)

    } catch (error) {
        const errorMessage = error.response?.data?.message || error.message || "unknown error"
        handleError(errorMessage)
    }
    finally{
        setLoading(false)
    }
}
export default updateTaskAPI;