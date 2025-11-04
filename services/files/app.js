const express = require('express');
const AWS = require('aws-sdk');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

const S3 = new AWS.S3({ region: process.env.AWS_REGION || 'ap-south-1' });
const BUCKET = process.env.S3_BUCKET || 'your-dev-bucket';

// Simple demo auth middleware
app.use((req,res,next)=>{
  const auth = req.headers.authorization || '';
  req.user = { username: auth.split(' ')[1] || 'demo' };
  next();
});

app.post('/presign', async (req,res)=>{
  const { key, contentType } = req.body;
  try {
    const params = { Bucket: BUCKET, Key: key, Expires: 3600, ContentType: contentType || 'application/octet-stream' };
    const url = await S3.getSignedUrlPromise('putObject', params);
    return res.json({ url });
  } catch(err){
    console.error(err);
    return res.status(500).json({ error: 'presign failed' });
  }
});

app.get('/download/:key', async (req,res)=>{
  const key = req.params.key;
  try{
    const url = await S3.getSignedUrlPromise('getObject', { Bucket: BUCKET, Key: key, Expires: 3600 });
    return res.json({ url });
  }catch(err){
    console.error(err);
    return res.status(500).json({error:'download failed'});
  }
});

app.get('/list', async (req,res)=>{
  try{
    const resp = await S3.listObjectsV2({ Bucket: BUCKET, Prefix: `${req.user.username}/` }).promise();
    return res.json(resp.Contents || []);
  }catch(err){
    console.error(err);
    return res.status(500).json({error:'list failed'});
  }
});

app.delete('/delete', async (req,res)=>{
  const { key } = req.body;
  try{
    await S3.deleteObject({ Bucket: BUCKET, Key: key }).promise();
    return res.json({ ok:true });
  }catch(err){
    console.error(err);
    return res.status(500).json({error:'delete failed'});
  }
});

app.listen(8080, ()=>console.log('files service listening on 8080'));
