import { NextResponse } from 'next/server';
import {
  createAnalysis,
  getAnalyses,
  getAverageScore,
  getLeaderboard,
  getTotalAnalysesCount,
} from '@/db/queries';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { code, language, mode, score, analysisResult, roastComment } = body;

    if (!code || !language) {
      return NextResponse.json(
        { error: 'Code and language are required' },
        { status: 400 }
      );
    }

    const analysis = await createAnalysis({
      code,
      language,
      mode: mode ?? 'serious',
      score: score ?? null,
      analysisResult: analysisResult ?? null,
      roastComment: roastComment ?? null,
    });

    return NextResponse.json(analysis, { status: 201 });
  } catch (error) {
    console.error('Error creating analysis:', error);
    return NextResponse.json(
      { error: 'Failed to create analysis' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');
    const limit = parseInt(searchParams.get('limit') ?? '10', 10);
    const offset = parseInt(searchParams.get('offset') ?? '0', 10);

    if (type === 'leaderboard') {
      const leaderboard = await getLeaderboard(limit);
      return NextResponse.json(leaderboard);
    }

    if (type === 'stats') {
      const [count, avgScore] = await Promise.all([
        getTotalAnalysesCount(),
        getAverageScore(),
      ]);
      return NextResponse.json({ count, averageScore: avgScore });
    }

    const analyses = await getAnalyses(limit, offset);
    return NextResponse.json(analyses);
  } catch (error) {
    console.error('Error fetching analyses:', error);
    return NextResponse.json(
      { error: 'Failed to fetch analyses' },
      { status: 500 }
    );
  }
}
