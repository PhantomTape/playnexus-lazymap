export interface LazyMapResult {
  id: string;
  target: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  hosts: LazyMapHost[];
  network: LazyMapNetwork;
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface LazyMapHost {
  ip: string;
  hostname?: string;
  ports: LazyMapPort[];
  os?: string;
  services: LazyMapService[];
  timestamp: Date;
}

export interface LazyMapPort {
  port: number;
  state: 'open' | 'closed' | 'filtered';
  service?: string;
}

export interface LazyMapService {
  name: string;
  port: number;
  version?: string;
}

export interface LazyMapNetwork {
  topology: any;
  connections: any[];
}

export interface LazyMapOptions {
  target: string;
  ports?: string;
  threads?: number;
  timeout?: number;
  verbose?: boolean;
}

