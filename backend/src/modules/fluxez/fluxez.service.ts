import { Injectable, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FluxezClient } from '@fluxez/node-sdk';

@Injectable()
export class FluxezService implements OnModuleInit {
  private _client: FluxezClient; // Service role client for data operations
  private _authClient: FluxezClient; // Anon client for auth operations

  constructor(private configService: ConfigService) {}

  async onModuleInit() {
    const serviceKey = this.configService.get('FLUXEZ_API_KEY');
    const anonKey = this.configService.get('FLUXEZ_ANON_KEY');

    if (!serviceKey) {
      throw new Error('FLUXEZ_API_KEY is required');
    }

    if (!anonKey) {
      throw new Error('FLUXEZ_ANON_KEY is required');
    }

    // Initialize service role client for data operations
    this._client = new FluxezClient(serviceKey);

    // Initialize anon client for auth operations
    this._authClient = new FluxezClient(anonKey);

    console.log('✅ Fluxez SDK initialized with dual-key system');
  }

  // ============================================
  // Database Operations
  // ============================================

  async findMany(tableName: string, conditions: any = {}, options: any = {}) {
    try {
      // Use the new SDK findMany method
      return await this._client.findMany(tableName, conditions, {
        limit: options.limit,
        offset: options.offset,
        orderBy: options.orderBy,
        order: options.order
      });
    } catch (error: any) {
      console.error('findMany error:', error);
      return [];
    }
  }

  async findOne(tableName: string, conditions: any) {
    try {
      // Use the new SDK findOne method
      return await this._client.findOne(tableName, conditions);
    } catch (error: any) {
      console.error('findOne error:', error);
      return null;
    }
  }

  async insert(tableName: string, data: any) {
    try {
      // Use the new SDK insert method
      const result = await this._client.insert(tableName, data);
      return result.data?.[0] || result.data;
    } catch (error: any) {
      console.error('insert error:', error);
      throw new Error(`Failed to insert into ${tableName}: ${error.message || error}`);
    }
  }

  async update(tableName: string, idOrConditions: any, data: any) {
    try {
      // Use the new SDK update method
      const result = await this._client.update(tableName, data, idOrConditions);
      return result.data?.[0] || result.data;
    } catch (error: any) {
      console.error('update error:', error);
      return null;
    }
  }

  async delete(tableName: string, idOrWhere: string | Record<string, any>) {
    try {
      // Use the new SDK delete method that supports both ID and WHERE object
      await this._client.delete(tableName, idOrWhere);
      return true;
    } catch (error: any) {
      console.error('delete error:', error);
      return false;
    }
  }

  // ============================================
  // Authentication methods
  // ============================================

  async signUp(email: string, password: string, metadata?: any) {
    try {
      const user = await this._authClient.auth.register({
        email,
        password,
        name: metadata?.name,
        metadata
      });
      return user;
    } catch (error: any) {
      throw new Error(`Sign up failed: ${error.message}`);
    }
  }

  async signIn(email: string, password: string) {
    try {
      const authToken = await this._authClient.auth.login({
        email,
        password
      });
      return authToken;
    } catch (error: any) {
      throw new Error(`Sign in failed: ${error.message}`);
    }
  }

  async signOut() {
    try {
      await this._authClient.auth.logout();
      return { success: true };
    } catch (error: any) {
      throw new Error(`Sign out failed: ${error.message}`);
    }
  }

  async getCurrentUser() {
    try {
      const user = await this._authClient.auth.me();
      return user;
    } catch (error: any) {
      console.error('getCurrentUser error:', error);
      return null;
    }
  }

  // ============================================
  // Storage Operations - Simple upload and get
  // ============================================

  async uploadFile(filePath: string, buffer: Buffer, options?: any) {
    try {
      const result = await this._client.storage.upload(
        buffer,
        filePath,
        {
          contentType: options?.contentType || 'application/octet-stream',
          metadata: options?.metadata
        }
      );

      return {
        url: result.url,
        path: result.path,
        id: result.id,
        size: result.size
      };
    } catch (error: any) {
      throw new Error(`Upload failed: ${error.message || error}`);
    }
  }

  async getFile(filePath: string) {
    try {
      const result = await this._client.storage.getFile(filePath);
      return result;
    } catch (error: any) {
      throw new Error(`Get file failed: ${error.message || error}`);
    }
  }

  // ============================================
  // Email Operations
  // ============================================

  async sendEmail(to: string | string[], subject: string, html: string, options?: any) {
    try {
      const result = await this._client.email.send(to, subject, html, {
        cc: options?.cc,
        bcc: options?.bcc,
        replyTo: options?.replyTo,
        attachments: options?.attachments,
        metadata: options?.metadata
      });

      return {
        success: true,
        messageId: result.messageId,
        status: result.status
      };
    } catch (error: any) {
      throw new Error(`Send email failed: ${error.message || error}`);
    }
  }

  async sendTemplateEmail(to: string | string[], templateId: string, data: any, options?: any) {
    try {
      const result = await this._client.email.sendTemplated(templateId, to, data, {
        cc: options?.cc,
        bcc: options?.bcc,
        replyTo: options?.replyTo,
        attachments: options?.attachments,
        metadata: options?.metadata
      });

      return {
        success: true,
        messageId: result.messageId,
        status: result.status
      };
    } catch (error: any) {
      throw new Error(`Send template email failed: ${error.message || error}`);
    }
  }

  async createEmailTemplate(name: string, subject: string, htmlTemplate: string, textTemplate?: string) {
    try {
      const result = await this._client.email.createTemplate(name, subject, htmlTemplate, textTemplate);
      return result;
    } catch (error: any) {
      throw new Error(`Create email template failed: ${error.message || error}`);
    }
  }

  async getEmailTemplate(templateId: string) {
    try {
      const result = await this._client.email.getTemplate(templateId);
      return result;
    } catch (error: any) {
      throw new Error(`Get email template failed: ${error.message || error}`);
    }
  }

  async listEmailTemplates() {
    try {
      const result = await this._client.email.listTemplates();
      return result;
    } catch (error: any) {
      throw new Error(`List email templates failed: ${error.message || error}`);
    }
  }
}
