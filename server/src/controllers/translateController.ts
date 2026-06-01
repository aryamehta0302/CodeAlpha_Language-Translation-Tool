import { Request, Response, NextFunction } from 'express';
import { TranslateRequest, TranslateResponse } from '../types/index';
import { translatorService } from '../services/translatorService';
import { ApiError } from '../middleware/errorHandler';

export const translateController = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { text, from, to } = req.body as TranslateRequest;

    // Validate request body
    if (!text || typeof text !== 'string') {
      throw new ApiError(400, 'Invalid or missing text field');
    }

    if (!to || typeof to !== 'string') {
      throw new ApiError(400, 'Invalid or missing target language field');
    }

    // Validate text is not just whitespace
    if (!text.trim()) {
      throw new ApiError(400, 'Text cannot be empty or whitespace');
    }

    // Perform translation
    const translatedText = await translatorService.translate({
      text: text.trim(),
      from: from || 'auto',
      to,
    });

    const response: TranslateResponse = {
      success: true,
      translatedText,
    };

    res.status(200).json(response);
  } catch (error) {
    next(error);
  }
};
