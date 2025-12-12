import Router, { type Request, type Response } from 'express';

const pageRouter = Router();

pageRouter.get('/my-story', (_req: Request, res: Response) => {
  res.status(200).send('My Story');
});

export default pageRouter;
