import { cacheLife, cacheTag } from 'next/cache';
import { serverTrpc } from '@/trpc/rsc';
import { ShameLeaderboard } from './shame-leaderboard';

async function getHomeShameLeaderboardData() {
  'use cache';
  cacheLife('hours');
  cacheTag('leaderboard');

  return serverTrpc.leaderboard.getShameLeaderboard();
}

export async function HomeShameLeaderboard() {
  const data = await getHomeShameLeaderboardData();

  return <ShameLeaderboard items={data.items} totalCount={data.totalCount} />;
}
