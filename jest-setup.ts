import '@testing-library/jest-dom';

class MockTextEncoder {
  encode(input?: string): Uint8Array {
    return new Uint8Array([]);
  }
}

class MockTextDecoder {
  decode(input?: Uint8Array): string {
    return '';
  }
}

(global as any).TextEncoder = MockTextEncoder;
(global as any).TextDecoder = MockTextDecoder;
