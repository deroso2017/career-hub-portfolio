import {
  S3Client,
  GetObjectCommand,
  PutObjectCommand,
  DeleteObjectCommand,
  HeadObjectCommand,
} from "@aws-sdk/client-s3";

import { mkdir, readFile, writeFile, unlink } from "node:fs/promises";
import path from "node:path";

const endpoint = process.env.B2_ENDPOINT || process.env.S3_ENDPOINT;
const bucket = process.env.B2_BUCKET || process.env.S3_BUCKET;
const accessKeyId = process.env.B2_KEY_ID || process.env.S3_ACCESS_KEY_ID;
const secretAccessKey =
  process.env.B2_APPLICATION_KEY || process.env.S3_SECRET_ACCESS_KEY;

const endpointRegion = endpoint?.match(
  /s3\.([a-z0-9-]+)\.backblazeb2\.com/i,
)?.[1];

const region =
  process.env.B2_REGION ||
  process.env.S3_REGION ||
  endpointRegion ||
  "us-east-005";

const enabled = Boolean(endpoint && bucket && accessKeyId && secretAccessKey);

const client = enabled
  ? new S3Client({
      region,
      endpoint,
      forcePathStyle: true,
      credentials: {
        accessKeyId: accessKeyId!,
        secretAccessKey: secretAccessKey!,
      },
    })
  : null;

function isNotFoundError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;
  const err = error as {
    name?: string;
    Code?: string;
    code?: string;
    $metadata?: { httpStatusCode?: number };
  };
  return (
    err.name === "NoSuchKey" ||
    err.name === "NotFound" ||
    err.Code === "NoSuchKey" ||
    err.code === "NoSuchKey" ||
    err.$metadata?.httpStatusCode === 404
  );
}

function localPath(key: string) {
  const root = path.resolve(process.cwd(), "storage");
  const target = path.resolve(root, key);

  if (!target.startsWith(root + path.sep)) {
    throw new Error("Invalid storage path");
  }

  return target;
}

export async function getDocument(key: string): Promise<Buffer | null> {
  if (client && bucket) {
    try {
      const result = await client.send(
        new GetObjectCommand({ Bucket: bucket, Key: key }),
      );

      if (!result.Body) return null;

      return Buffer.from(await result.Body.transformToByteArray());
    } catch (error) {
      if (isNotFoundError(error)) {
        return null;
      }

      console.error("[B2 GET ERROR]", {
        bucket,
        key,
        error,
      });

      throw error;
    }
  }

  try {
    return await readFile(localPath(key));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") {
      return null;
    }

    throw error;
  }
}

export async function putDocument(
  key: string,
  bytes: Buffer,
  contentType = "application/pdf",
) {
  if (client && bucket) {
    return client.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: bytes,
        ContentType: contentType,
      }),
    );
  }

  const target = localPath(key);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, bytes);
}

export async function removeDocument(key: string) {
  if (client && bucket) {
    return client.send(new DeleteObjectCommand({ Bucket: bucket, Key: key }));
  }

  try {
    await unlink(localPath(key));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") {
      throw error;
    }
  }
}

export async function hasDocument(key: string): Promise<boolean> {
  if (client && bucket) {
    try {
      await client.send(new HeadObjectCommand({ Bucket: bucket, Key: key }));
      return true;
    } catch (error) {
      if (isNotFoundError(error)) {
        return false;
      }

      console.error("[B2 HEAD ERROR]", { bucket, key, error });
      throw error;
    }
  }

  return (await getDocument(key)) !== null;
}

export const storageMode = () =>
  enabled ? `Backblaze B2 (${region})` : "local filesystem";
