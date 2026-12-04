import createNextIntlPlugin from 'next-intl/plugin';
const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');
/** For Capacitor static bundle later: add output:'export' and drop middleware, or load the deployed URL. */
export default withNextIntl({});
