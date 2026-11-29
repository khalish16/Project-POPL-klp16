import { NextResponse } from 'next/server';
import { requireUser } from '@/lib/auth';
import { NutritionService } from '@/lib/services/NutritionService';
import { NutritionFacade } from '@/lib/services/NutritionFacade';
import { AppLogger } from '@/lib/logger';

export async function POST(req: Request) {
  const logger = AppLogger.getInstance();
  const startedAt = Date.now();
  let userId: number | undefined;

  try {
    const user = await requireUser();
    userId = user.id;
    const data = await req.json();
    const clean = {
      age: Number(data.age),
      gender: data.gender,
      height: Number(data.height),
      weight: Number(data.weight),
      activityLevel: data.activityLevel,
      goal: data.goal,
    };
    await new NutritionService().upsert(user.id, clean);
    const result = new NutritionFacade().calculate(clean as any);

    logger.info({
      action: 'nutrition.upsert',
      method: 'POST',
      path: '/api/nutrition',
      userId,
      statusCode: 200,
      durationMs: Date.now() - startedAt,
      message: 'Profil nutrisi disimpan',
      metadata: { goal: clean.goal, activityLevel: clean.activityLevel },
    });

    return NextResponse.json({ result });
  } catch (e: any) {
    const statusCode = e.message === 'UNAUTHORIZED' ? 401 : 400;
    logger.error({
      action: 'nutrition.upsert',
      method: 'POST',
      path: '/api/nutrition',
      userId,
      statusCode,
      durationMs: Date.now() - startedAt,
      message: e.message,
    });
    return NextResponse.json({ message: e.message }, { status: statusCode });
  }
}
