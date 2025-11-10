import { Injectable, NotFoundException } from '@nestjs/common';
import { FluxezService } from '../fluxez/fluxez.service';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class FileUploadService {
  constructor(private readonly fluxezService: FluxezService) {}

  async uploadFile(file: Express.Multer.File, userId: string) {
    // Generate unique file path with user context
    const timestamp = Date.now();
    const fileExtension = file.originalname.split('.').pop();
    const fileName = `${uuidv4()}-${timestamp}.${fileExtension}`;
    const filePath = `uploads/${userId}/${fileName}`;

    // Upload file to storage
    const result = await this.fluxezService.uploadFile(
      filePath,
      file.buffer,
      {
        contentType: file.mimetype,
        metadata: {
          userId,
          originalName: file.originalname,
          uploadedAt: new Date().toISOString(),
        },
      }
    );

    return {
      success: true,
      file: {
        id: result.id,
        url: result.url,
        path: result.path,
        size: result.size,
        name: file.originalname,
        mimeType: file.mimetype,
      },
    };
  }

  async uploadMultipleFiles(files: Express.Multer.File[], userId: string) {
    const uploadPromises = files.map(file => this.uploadFile(file, userId));
    const results = await Promise.all(uploadPromises);

    return {
      success: true,
      files: results.map(r => r.file),
      count: results.length,
    };
  }

  async uploadImage(file: Express.Multer.File, userId: string) {
    // Generate unique file path for images
    const timestamp = Date.now();
    const fileExtension = file.originalname.split('.').pop();
    const fileName = `img-${uuidv4()}-${timestamp}.${fileExtension}`;
    const filePath = `images/${userId}/${fileName}`;

    // Upload image to storage
    const result = await this.fluxezService.uploadFile(
      filePath,
      file.buffer,
      {
        contentType: file.mimetype,
        metadata: {
          userId,
          originalName: file.originalname,
          type: 'image',
          uploadedAt: new Date().toISOString(),
        },
      }
    );

    return {
      success: true,
      image: {
        id: result.id,
        url: result.url,
        path: result.path,
        size: result.size,
        name: file.originalname,
        mimeType: file.mimetype,
      },
    };
  }

  async getFile(filePath: string) {
    try {
      const file = await this.fluxezService.getFile(filePath);

      if (!file) {
        throw new NotFoundException('File not found');
      }

      return {
        success: true,
        file: {
          id: file.id,
          url: file.url,
          path: file.path,
          filename: file.filename,
          size: file.size,
          contentType: file.contentType,
          metadata: file.metadata,
          createdAt: file.createdAt,
          updatedAt: file.updatedAt,
        },
      };
    } catch (error) {
      if (error instanceof NotFoundException) {
        throw error;
      }
      throw new NotFoundException('File not found or access denied');
    }
  }
}
