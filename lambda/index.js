const AWS = require('aws-sdk');
const S3 = new AWS.S3();
exports.handler = async (event) => {
  console.log('S3 event', JSON.stringify(event));
  for(const record of event.Records){
    const bucket = record.s3.bucket.name;
    const key = record.s3.object.key;
    const destKey = 'thumbs/' + key;
    await S3.copyObject({ Bucket: bucket, CopySource: `${bucket}/${key}`, Key: destKey }).promise();
  }
  return { status: 'done' };
};
