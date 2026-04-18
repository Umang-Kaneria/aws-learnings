exports.handler = async (event) => {
    const id = event.pathParameters.id;
    return {
        statusCode: 200,
        body: JSON.stringify({
            id,
            title: "Sample note",
            content: "This is a mock response"
        })
    }
}