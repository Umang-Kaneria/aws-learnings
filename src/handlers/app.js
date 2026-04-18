exports.handler = async (event) => {
    console.log("EVENT: ", JSON.stringify(event));

    try {
        return {
            statusCode: 200,
            body: JSON.stringify({
                success: true,
                message: 'Lambda is working!!',
                input: event.queryStringParameters || null,
            })
        };
    } catch (error) {
        return {
            statusCode: 500,
            body: JSON.stringify({
                success: false,
                message: error.message
            })
        };
    }
}