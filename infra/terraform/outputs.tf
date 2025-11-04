output "s3_bucket" { value = aws_s3_bucket.files.bucket }
output "dynamodb_table" { value = aws_dynamodb_table.metadata.name }
