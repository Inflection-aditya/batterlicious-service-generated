
export const TELEMETRY_ENABLED = process.env.ENABLE_TELEMETRY === 'true' ? true : false;

////////////////////////////////////////////////////////////////////////////////

export function getServiceName() {
    const environment = process.env.NODE_ENV ?? '';
    const name = process.env.SERVICE_NAME ?? 'Awards-service';
    const serviceName = `${name}-${environment}`;
    return serviceName;
}

export function getEnvironment() {
    return process.env.NODE_ENV ?? 'development';
}

export function getServiceVersion() {
    return process.env.SERVICE_VERSION ?? '1.0.0';
}
