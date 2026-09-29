# Remote state: create the S3 bucket and DynamoDB table once, manually, before running this.
#   aws s3api create-bucket --bucket hms-terraform-state --region us-east-1
#   aws dynamodb create-table --table-name hms-terraform-locks \
#     --attribute-definitions AttributeName=LockID,AttributeType=S \
#     --key-schema AttributeName=LockID,KeyType=HASH \
#     --billing-mode PAY_PER_REQUEST
terraform {
  backend "s3" {
    bucket         = "hms-terraform-state"
    key            = "healthcare-management-system/terraform.tfstate"
    region         = "us-east-1"
    dynamodb_table = "hms-terraform-locks"
    encrypt        = true
  }
}
