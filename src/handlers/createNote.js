const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand }  = require('@aws-sdk/lib-dynamodb');

const client = new DynamoDBClient({});
const ddb = DynamoDBDocumentClient.from(client);


exports.handler = async (event) => {
    try {
        const body = JSON.parse(event.body)
        const note = {
            id: Date.now().toString(),
            title: body.title,
            content: body.content
        }
        
        await ddb.send(new PutCommand({
            TableName: 'Notes',
            Item: note
        }))

        return {
            statusCode: 201,
            body: JSON.stringify(note)
        };
    } catch(error) {
        return {
            statusCode: 400,
            body: JSON.stringify({
                message: error.message
            })
        }
    }
}