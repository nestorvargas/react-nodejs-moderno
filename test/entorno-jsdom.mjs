// El "navegador de mentiras" de las pruebas: jsdom, con lo que le
// falta para MSW y para la red. Es el testEnvironment por defecto
// (jest.config.mjs); las pruebas de servidor usan Node con
//   /** @jest-environment node */
//
// ¿Por qué no basta con jest-environment-jsdom?
// jsdom imita el navegador pero no trae fetch, Response, Headers,
// streams, TextEncoder ni setImmediate. MSW y nuestro código los
// necesitan, así que se los pasamos desde Node (que sí los tiene).
//
// ¿Por qué no se copia FormData de Node?
// React arma el FormData de un <form> al enviarlo (Server Actions,
// como el boletín). El FormData de Node no entiende un <form> de
// jsdom y falla; el de jsdom sí, así que se queda el de jsdom.
import { TestEnvironment as JSDOMEnvironment } from 'jest-environment-jsdom';

class EntornoJsdom extends JSDOMEnvironment {
  constructor(...args) {
    super(...args);

    // jsdom pide la versión "de navegador" de cada paquete. MSW
    // necesita la de Node (msw/node), así que se apaga esa regla
    this.customExportConditions = [''];

    const deNode = {
      fetch,
      Request,
      Response,
      Headers,
      Blob,
      AbortController,
      AbortSignal,
      URL,
      URLSearchParams,
      TextEncoder,
      TextDecoder,
      TextEncoderStream,
      TextDecoderStream,
      ReadableStream,
      WritableStream,
      TransformStream,
      BroadcastChannel,
      structuredClone,
      setImmediate,
      clearImmediate,
    };
    Object.assign(this.global, deNode);
  }
}

export default EntornoJsdom;
