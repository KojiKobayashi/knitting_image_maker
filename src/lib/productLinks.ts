const AMAZON_AFFILIATE_QUERY = 'linkCode=ll2&tag=knittingimage-22&linkId=e4fe9651af9695cb95e5d5eb9523e9ab&ref_=as_li_ss_tl';

export function getAmazonProductUrl(asin: string): string {
  return `https://www.amazon.co.jp/dp/${encodeURIComponent(asin)}?&${AMAZON_AFFILIATE_QUERY}`;
}