import { NodeSDK, NodeSDKConfiguration } from '@opentelemetry/sdk-node';
import { BatchSpanProcessor } from '@opentelemetry/sdk-trace-node';
import { ExpressInstrumentation, ExpressLayerType } from '@opentelemetry/instrumentation-express';
import { HttpInstrumentation } from '@opentelemetry/instrumentation-http';
const { Resource } = require('@opentelemetry/resources');
import { getEnvironment, getServiceName, getServiceVersion, TELEMETRY_ENABLED } from './telemetry.helper';





///////////////////////////////////////////////////////////////////////////

export class Telemetry {

    private static _instance: Telemetry = null;

    private _sdk: NodeSDK = null;

    private constructor() {
        console.info('Initializing the telemetry...');
    }

    public static instance(): Telemetry {
        return this._instance || (this._instance = new this());
    }

    public start = async (): Promise<boolean> => {
        return new Promise((resolve, reject) => {
            try {
                if (!TELEMETRY_ENABLED) {
                    console.info('Telemetry is disabled. Skipping initialization...');
                    resolve(true);
                    return;
                }
                const options = this.getTelemetryOptions();
                this._sdk = new NodeSDK(options);
                this._sdk.start();
                resolve(true);
            } catch (error) {
                console.error('Error initializing the scheduler.: ' + error.message);
                reject(false);
            }
        });
    };

    public shutdown = async (): Promise<boolean> => {
        return new Promise((resolve, reject) => {
            try {
                if (!TELEMETRY_ENABLED) {
                    console.info('Telemetry is disabled. Skipping shutdown...');
                    resolve(true);
                    return;
                }
                this._sdk.shutdown();
                resolve(true);
            } catch (error) {
                console.error('Error stopping the scheduler.: ' + error.message);
                reject(false);
            }
        });
    };

    private getTelemetryOptions = (): Partial<NodeSDKConfiguration> => {

        // Construct the resource
        const serviceName = getServiceName();
        const serviceVersion = getServiceVersion();
        const environment = getEnvironment();
        const resource = Resource.default().merge(
            new Resource({
                ["ServiceName"]: serviceName,
                ["ServiceVersion"]: serviceVersion,
                ["DeploymentEnvironment"]: environment,
            }),
        );

        //Tracing exporters
        const traceExporter = new ConsoleSpanExporter();

        // Span processor
        const spanProcessor = new BatchSpanProcessor(traceExporter);

                // Metrics exporter
        const metricExporter = new ConsoleMetricExporter();
        // Metrics reader
        const reader: MetricReader = new PeriodicExportingMetricReader({
            exporter: metricExporter,
            exportIntervalMillis: 3000,
        });


        const instrumentations = [
            new HttpInstrumentation({
                //Ignore health-check, docs, swagger, openapi.json requests
                ignoreIncomingRequestHook: (req) => {
                    return (
                        req.url.includes('/health-check') ||
                        req.url.includes('/docs') ||
                        req.url.includes('/swagger') ||
                        req.url.includes('/openapi.json')
                    );
                },
            }),
            new ExpressInstrumentation({
                ignoreLayersType: [ExpressLayerType.MIDDLEWARE, ExpressLayerType.ROUTER],
                requestHook: (span, req) => {
                    span.setAttribute('Method', req.request.method);
                    span.setAttribute('Url', req.request.url);
                    span.setAttribute('ServerName', serviceName);
                }
            }),
        ];

        const options: Partial<NodeSDKConfiguration> = {
            serviceName: serviceName,
            resource: resource,
            instrumentations: instrumentations,
            spanProcessors: [spanProcessor],
            traceExporter: traceExporter,
            metricReader: reader,
        };
        return options;
    };

    public details = () => {
        console.log('Telemetry details\n');
        console.log('Telemetry enabled: ', TELEMETRY_ENABLED);
        console.log('Service resource : ', getServiceName());
        console.log('Trace Exporter   : ', 'Console');
        console.log('Metric Exporter  : ', 'None');
    };

}

(async () => {
    await Telemetry.instance().start();
    //console.info('Telemetry initialized...');
})();

////////////////////////////////////////////////////////////////////////////////





