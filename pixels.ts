namespace $ {

	export const $bog_pixels_land = 'RMnLQZMX_V9XC3gib'

	export const $bog_pixels_seed = 'TEFORETJy0GTF1fVwt4ImwAAAAAAAAEARMnLQZMXAQDuUCRrAwAAAP9n9FpslU8hLShfuzPyHXoBOH0LiNxNBwcb+ZI+EbFaKAUyGwYYYd4xJ6+oqBjIIcItZaoyZHu9frGUbFPtbm3/6qFOhd+DfHgkyZO8Xo3NJxBNzvzHGbxtM8SgZaudHAVQ9r8eJ+MlGzqZsNa6eZMOknUt4FXvs8I+jmPyCTY2/oMCAO5QJGtEyctBkxdX1cLeCJtiFT+2UP1V5XQBRVJP60yY/YhooHz7oMKg9nZvQid0XbIXl/Fec2bDvb+12E0TAFp/emp364BK83fMc8BuIwYlJ0WJr1VRS5UCfgnhT1fHA31W/lPuC//PhIV8AgIcnmvTKmsI/T8BAO5QJGtEyctBkxdX1cLeCJsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/f8AAO1QJGtEyctBkxdX1cLeCJtEyctBkxdX1cLeCJsAAAAAAAAAAAAAAAAAAAAA/f8AAO5QJGtEyctBkxdX1cLeCJt/l0wMyZ8e2PKnJUoAAAAAAAAAAAAAAAAAAAAA'

	export const $bog_pixels_side = 100

	export const $bog_pixels_block = 10

	export class $bog_pixels_board extends $giper_baza_dict.with({
		Lots: $giper_baza_list_dict,
	}) {}

	export type $bog_pixels_rect = {
		x: number
		y: number
		w: number
		h: number
	}

	export type $bog_pixels_lot = $bog_pixels_rect & {
		image: string
		link: string
		title: string
		lord: string
		time: number
	}

	export type $bog_pixels_sale = $bog_pixels_lot & {
		price: number
	}

	export function $bog_pixels_price( sold: number ) {
		return 100 + Math.floor( sold / 100 )
	}

	export function $bog_pixels_cross( a: $bog_pixels_rect, b: $bog_pixels_rect ) {
		return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h
	}

	export function $bog_pixels_inside( rect: $bog_pixels_rect ) {
		return [ rect.x, rect.y, rect.w, rect.h ].every( Number.isInteger )
			&& rect.x >= 0 && rect.y >= 0 && rect.w > 0 && rect.h > 0
			&& rect.x + rect.w <= $bog_pixels_side
			&& rect.y + rect.h <= $bog_pixels_side
	}

	export function $bog_pixels_free( rect: $bog_pixels_rect, sales: readonly $bog_pixels_rect[] ) {
		return $bog_pixels_inside( rect ) && !sales.some( sale => $bog_pixels_cross( rect, sale ) )
	}

	export function $bog_pixels_settle( lots: readonly $bog_pixels_lot[] ) {

		const order = [ ... lots ].sort( ( a, b )=> a.time - b.time || ( a.lord < b.lord ? -1 : a.lord > b.lord ? 1 : 0 ) )
		const sales = [] as $bog_pixels_sale[]
		let sold = 0

		for( const lot of order ) {
			if( !$bog_pixels_free( lot, sales ) ) continue
			sales.push({ ... lot, price: $bog_pixels_price( sold ) })
			sold += lot.w * lot.h
		}

		return sales

	}

	export function $bog_pixels_span( a: readonly[ number, number ], b: readonly[ number, number ] ): $bog_pixels_rect {
		const x = Math.min( a[0], b[0] )
		const y = Math.min( a[1], b[1] )
		return { x, y, w: Math.abs( a[0] - b[0] ) + 1, h: Math.abs( a[1] - b[1] ) + 1 }
	}

}
