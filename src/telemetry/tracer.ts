import { Context, SpanOptions, context, trace } from '@opentelemetry/api';
import { propagation } from '@opentelemetry/api';
import { TELEMETRY_ENABLED } from './telemetry.helper';
import { ContextManager } from './context.manager';

////////////////////////////////////////////////////////////////////////////////

export function TraceSpan(spanName: string, options: SpanOptions = {}): MethodDecorator {
    return function (
        target: Object,
        propertyKey: string | symbol,
        descriptor: TypedPropertyDescriptor<any>
    ): void {
        const originalMethod = descriptor.value;

        descriptor.value = function (...args: any[]) {
            if (!TELEMETRY_ENABLED) {
                return originalMethod.apply(this, args);
            }
            const contextManager = new ContextManager();
            return contextManager.withSpan(spanName || String(propertyKey), options, (span) => {
                try {
                    const result = originalMethod.apply(this, args);

                    if (result instanceof Promise) {
                        return result
                            .then((resolvedValue) => {
                                // You can add any span attributes here if needed.
                                return resolvedValue;
                            })
                            .catch((error) => {
                                // Handle errors by marking the span as failed.
                                span.recordException(error);
                                throw error;
                            })
                            .finally(() => {
                                span.end(); // Ensure the span is ended after async completion.
                            });
                    } else {
                        // Synchronous return value
                        return result;
                    }
                } catch (error) {
                    // Handle errors by marking the span as failed.
                    span.recordException(error);
                    span.end();
                    throw error;
                }
            });
        };
    };
}

////////////////////////////////////////////////////////////////////////////////

// Inject outgoing request headers with the current span context
export const injectHeaders = (headers: any, attributes: any): any => {
    if (!TELEMETRY_ENABLED) {
        return headers;
    }
    const currentSpan = trace.getSpan(context.active());

    if (!currentSpan) {
        return headers;
    }
    if (attributes) {
        for (const key in attributes) {
            currentSpan.setAttribute(key, attributes[key]);
        }
    }
    //Set the span context in the current context
    const spanContext = trace.setSpan(context.active(), currentSpan);

    const carrier = {};

    propagation.inject(context.active(), carrier);
    headers['traceparent'] = carrier['traceparent'];
    headers['tracestate'] = carrier['tracestate'];

    const traceId = currentSpan.spanContext().traceId;
    return headers;
};

// Extract the span context from the incoming request headers
export const extractContextFromHeaders = (headers: any): Context => {
    if (!TELEMETRY_ENABLED) {
        return null;
    }
    const ctx = propagation.extract(context.active(), headers);
    return ctx;
};

////////////////////////////////////////////////////////////////////////////////
