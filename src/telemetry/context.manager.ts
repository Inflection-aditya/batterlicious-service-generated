import { context, trace, ROOT_CONTEXT, Span, SpanOptions } from '@opentelemetry/api';

////////////////////////////////////////////////////////////////////////////////

export class ContextManager {

    private currentContext = ROOT_CONTEXT;

    /**
     * Creates a new span and activates its context.
     * @param name - The name of the span.
     * @param options - Additional span options.
     * @param fn - The function to run within the context of the span.
     * @returns - The result of the function.
     */
    withSpan<T>(name: string, options: SpanOptions = {}, fn: (span: Span) => T): T {
        const tracer = trace.getTracer('default');
        const span = tracer.startSpan(name, options, this.currentContext);

        return context.with(trace.setSpan(context.active(), span), () => {
            this.currentContext = context.active();
            try {
                return fn(span);
            } finally {
                span.end();
            }
        });
    }

    /**
     * Runs the given function within the provided context.
     * @param newContext - The context to be set.
     * @param fn - The function to run within the context.
     * @returns - The result of the function.
     */
    withContext<T>(newContext: typeof ROOT_CONTEXT, fn: () => T): T {
        return context.with(newContext, () => {
            this.currentContext = context.active();
            return fn();
        });
    }

    /**
     * Gets the current active span.
     * @returns - The current active span.
     */
    getCurrentSpan(): Span | undefined {
        return trace.getSpan(this.currentContext);
    }
}
