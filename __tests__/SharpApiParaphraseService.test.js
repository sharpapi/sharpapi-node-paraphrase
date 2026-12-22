const { SharpApiParaphraseService } = require('../src');
const { version } = require('../package.json');

const STATUS_URL = 'https://sharpapi.com/api/v1/content/paraphrase/job/status/abc';

describe('SharpApiParaphraseService', () => {
  let service;
  let makeRequest;

  beforeEach(() => {
    service = new SharpApiParaphraseService('test-api-key');
    makeRequest = jest.spyOn(service, 'makeRequest').mockResolvedValue({ data: { status_url: STATUS_URL } });
  });

  test('posts only the content to /content/paraphrase and returns the status URL', async () => {
    const statusUrl = await service.paraphrase('The meeting was moved to Friday.');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/content/paraphrase', { content: 'The meeting was moved to Friday.' });
    expect(statusUrl).toBe(STATUS_URL);
  });

  test('sends the optional parameters under their API field names', async () => {
    await service.paraphrase('The meeting was moved to Friday.', 'French', 200, 'formal', 'Keep it short.');

    expect(makeRequest).toHaveBeenCalledWith('POST', '/content/paraphrase', {
      content: 'The meeting was moved to Friday.',
      language: 'French',
      max_length: 200,
      voice_tone: 'formal',
      context: 'Keep it short.',
    });
  });

  test('sends the package version in the User-Agent', () => {
    expect(service.userAgent).toBe(`@sharpapi/sharpapi-node-paraphrase/${version}`);
  });
});
