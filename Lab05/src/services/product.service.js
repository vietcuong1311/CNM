const client = require("../models/dynamodb");
const {
  PutItemCommand,
  ScanCommand,
  GetItemCommand,
  UpdateItemCommand,
  DeleteItemCommand
} = require("@aws-sdk/client-dynamodb");
const { v4: uuidv4 } = require("uuid");

const TABLE_NAME = process.env.TABLE_NAME;

exports.getAll = async () => {
  const data = await client.send(new ScanCommand({ TableName: TABLE_NAME }));
  return data.Items.map(i => ({
    id: i.id.S,
    name: i.name.S,
    price: Number(i.price.N),
    url_image: i.url_image.S
  }));
};

exports.create = async (p) => {
  await client.send(new PutItemCommand({
    TableName: TABLE_NAME,
    Item: {
      id: { S: uuidv4() },
      name: { S: p.name },
      price: { N: p.price },
      url_image: { S: p.url_image }
    }
  }));
};

exports.findById = async (id) => {
  const data = await client.send(new GetItemCommand({
    TableName: TABLE_NAME,
    Key: { id: { S: id } }
  }));
  return {
    id,
    name: data.Item.name.S,
    price: data.Item.price.N,
    url_image: data.Item.url_image.S
  };
};

exports.update = async (id, p) => {
  await client.send(new UpdateItemCommand({
    TableName: TABLE_NAME,
    Key: { id: { S: id } },
    UpdateExpression: "set #n=:n, price=:p, url_image=:u",
    ExpressionAttributeNames: { "#n": "name" },
    ExpressionAttributeValues: {
      ":n": { S: p.name },
      ":p": { N: p.price },
      ":u": { S: p.url_image }
    }
  }));
};

exports.remove = async (id) => {
  await client.send(new DeleteItemCommand({
    TableName: TABLE_NAME,
    Key: { id: { S: id } }
  }));
};
