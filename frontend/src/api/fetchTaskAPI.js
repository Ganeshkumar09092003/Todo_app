async function fetchTaskAPI(handleResponse, handleError, options = {}) {
  try {
    const baseUrl = import.meta.env.VITE_APP_API_BASE_URL;

        const endPoint = `/api/v2/tasks`;

        const url = new URL(endPoint, baseUrl);

        if(options.sortOptions){
            url.searchParams.append("sort_by", options.sortOptions)
            url.searchParams.append("sort_type","asc")
        }

        if(options.selectedStatus?.length){
            const stringifiedArray = JSON.stringify(options.selectedStatus)
            url.searchParams.append("status", stringifiedArray)
        }

        if(options.selectedLabels?.length){
            const stringifiedArray = JSON.stringify(options.selectedLabels)
            url.searchParams.append("labels", stringifiedArray)
        }

        const response = await fetch(url);

        if(!response.ok){
            const errorText = await response.text();
            throw new Error(`HTTP Error ${response.status}:${errorText}`)
        }
        const jsonData = await response.json();
        handleResponse(jsonData)

  } catch (error) {
    handleError(error.message)
  }  
}

export default fetchTaskAPI;