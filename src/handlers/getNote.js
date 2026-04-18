const { DynamoDBClient } = require("@aws-sdk/client-dynamodb");
const { DynamoDBDocumentClient, GetCommand } = require("@aws-sdk/lib-dynamodb");

const client = new DynamoDBClient({})
const ddb = DynamoDBDocumentClient.from(client)

exports.handler = async (event) => {
    try {
        const id = event.pathParameters.id;

        const result = await ddb.send(new GetCommand({
            TableName: "Notes",
            Key: { id }
        }))

        return {
            statusCode: 200,
            body: JSON.stringify(result.Item || {})
        }
    } catch(error) {
        return {
        statusCode: 500,
        body: JSON.stringify({
            message: error.message,
        }),
        };
    }
}