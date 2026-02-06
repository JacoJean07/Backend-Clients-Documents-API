import { Injectable } from '@nestjs/common'
import {
  S3Client,
  PutObjectCommand,
  ListObjectsV2Command,
  DeleteObjectsCommand,
} from '@aws-sdk/client-s3'

@Injectable()
export class DocumentsService {
  private s3 = new S3Client({
    region: process.env.AWS_REGION,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    },
  })

  private bucket = process.env.AWS_S3_BUCKET!

  async upload(clientId: string, files: Express.Multer.File[]) {
    const uploads = files.map((file) => {
      const key = `clients/${clientId}/${file.originalname}`

      return this.s3.send(
        new PutObjectCommand({
          Bucket: this.bucket,
          Key: key,
          Body: file.buffer,
          ContentType: file.mimetype,
          ACL: 'public-read',
        }),
      )
    })

    await Promise.all(uploads)

    return { ok: true }
  }

  async list(clientId: string) {
    const res = await this.s3.send(
      new ListObjectsV2Command({
        Bucket: this.bucket,
        Prefix: `clients/${clientId}/`,
      }),
    )

    return (
      res.Contents?.map((obj) => ({
        name: obj.Key?.split('/').pop(),
        url: `https://${this.bucket}.s3.amazonaws.com/${obj.Key}`,
      })) || []
    )
  }

  async deleteByClient(clientId: string) {
    const objects = await this.s3.send(
      new ListObjectsV2Command({
        Bucket: this.bucket,
        Prefix: `clients/${clientId}/`,
      }),
    )

    if (!objects.Contents?.length) return

    await this.s3.send(
      new DeleteObjectsCommand({
        Bucket: this.bucket,
        Delete: {
          Objects: objects.Contents.map((o) => ({ Key: o.Key! })),
        },
      }),
    )
  }
}
