import neo4j, { type Driver } from 'neo4j-driver';
import { getNeo4jConfig } from '@/lib/config';

let driver: Driver | undefined;

export function createGraphDriver(config: { uri: string; username: string; password: string }) {
  return neo4j.driver(config.uri, neo4j.auth.basic(config.username, config.password), {
    connectionTimeout: 1800,
    connectionAcquisitionTimeout: 2500,
    maxConnectionPoolSize: 4,
    maxTransactionRetryTime: 0,
    disableLosslessIntegers: true,
  });
}

export function getGraphDriver() {
  const config = getNeo4jConfig();
  return config ? (driver ??= createGraphDriver(config)) : null;
}
