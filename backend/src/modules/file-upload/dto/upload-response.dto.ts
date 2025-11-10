import { ApiProperty } from '@nestjs/swagger';

export class FileDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  url: string;

  @ApiProperty()
  path: string;

  @ApiProperty()
  name: string;

  @ApiProperty()
  size: number;

  @ApiProperty()
  mimeType: string;
}

export class UploadResponseDto {
  @ApiProperty()
  success: boolean;

  @ApiProperty({ type: FileDto })
  file: FileDto;
}

export class MultipleUploadResponseDto {
  @ApiProperty()
  success: boolean;

  @ApiProperty({ type: [FileDto] })
  files: FileDto[];

  @ApiProperty()
  count: number;
}

export class ImageUploadResponseDto {
  @ApiProperty()
  success: boolean;

  @ApiProperty({ type: FileDto })
  image: FileDto;
}

export class GetFileResponseDto {
  @ApiProperty()
  success: boolean;

  @ApiProperty()
  file: {
    id: string;
    url: string;
    path: string;
    filename: string;
    size: number;
    contentType: string;
    metadata?: Record<string, any>;
    createdAt: Date;
    updatedAt: Date;
  };
}
