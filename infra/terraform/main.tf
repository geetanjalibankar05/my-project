provider "aws" { region = "ap-south-1" }

resource "aws_s3_bucket" "files" {
  bucket = var.s3_bucket_name
  acl    = "private"
  force_destroy = true
}

resource "aws_ecr_repository" "files" { name = "files" }
resource "aws_ecr_repository" "frontend" { name = "frontend" }
resource "aws_ecr_repository" "auth" { name = "auth" }
resource "aws_ecr_repository" "metadata" { name = "metadata" }

resource "aws_dynamodb_table" "metadata" {
  name           = var.metadata_table
  billing_mode   = "PAY_PER_REQUEST"
  hash_key       = "owner"
  range_key      = "key"
  attribute {
    name = "owner"
    type = "S"
  }
  attribute {
    name = "key"
    type = "S"
  }
}
