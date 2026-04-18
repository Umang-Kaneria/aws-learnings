exports.handler = async (event) => {
    try {
        const body = JSON.parse(event.body)
        const note = {
            id: Date.now().toString(),
            title: body.title,
            content: body.content
        }
        console.log("Created note: ", note)
        return {
            statusCode: 201,
            body: JSON.stringify(note)
        };
    } catch(error) {
        return {
            statusCode: 400,
            body: JSON.stringify({
                message: "Invalid request"
            })
        }
    }
}