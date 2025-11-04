const express = require('express');
const AWS = require('aws-sdk');
const app = express();
app.use(express.json());
const ddb = new AWS.DynamoDB.DocumentClient({ region: process.env.AWS_REGION || 'ap-south-1' });
const TABLE = process.env.METADATA_TABLE || 'FileMetadata';

app.post('/metadata', async (req,res)=>{
  const item = req.body;
  try {
    await ddb.put({ TableName: TABLE, Item: item }).promise();
    return res.json({ ok:true });
  } catch(err){
    console.error(err);
    return res.status(500).json({ error: 'ddb put failed' });
  }
});

app.get('/metadata/:owner', async (req,res)=>{
  const owner = req.params.owner;
  try {
    const resp = await ddb.query({ TableName: TABLE, KeyConditionExpression: 'owner = :o', ExpressionAttributeValues: { ':o': owner } }).promise();
    return res.json(resp.Items || []);
  } catch(err){
    console.error(err);
    return res.status(500).json({ error: 'ddb query failed' });
  }
});

app.listen(8082, ()=>console.log('metadata running on 8082'));
