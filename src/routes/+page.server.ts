import type { Cookies } from '@sveltejs/kit';
import { getPosts, toggleLike } from '#lib/server/db.ts';
import type { Actions, PageServerLoad } from './$types';

function visitorID(cookies: Cookies) {
    let id = cookies.get('visitor');
	if (!id) {
		id = crypto.randomUUID();
		cookies.set('visitor', id, { path: '/', maxAge: 60 * 60 * 24 * 365 });
	}
	return id;
}

export const load: PageServerLoad = ({cookies}) => { posts: getPosts(visitorID(cookies)); };

export const actions: Actions = {
    like: async ({ request, cookies}) => {
        const data = await request.formData();
        toggleLike(Number(data.get('post_id')), visitorID(cookies));
    }
};