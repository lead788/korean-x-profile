export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface GetXProfileInput {
	/** X 사용자명 (@ 없이도 가능, username 또는 url 중 하나 필수) */
	username?: string;
	/** X 프로필 주소 (예: https://x.com/NASA). twitter.com 주소도 받습니다. */
	url?: string;
}
/** X 프로필 조회 */
export function getXProfile(input: GetXProfileInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetXPostInput {
	/** X 게시물 주소 (예: https://x.com/NASA/status/1234567890). /status/번호 형식이어야 하며 twitter.com 주소도 받습니다. */
	url: string;
}
/** X 게시물 조회 */
export function getXPost(input: GetXPostInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	getXProfile(input: GetXProfileInput, options?: ApickOptions): Promise<ApickResponse>;
	getXPost(input: GetXPostInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof getXProfile;
export default main;
