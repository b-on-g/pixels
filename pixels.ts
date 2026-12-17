namespace $ {

	export const $bog_pixels_land = 'xKVkbiBN_sg6ykQ3a'

	export const $bog_pixels_seed = 'TEFORMSlZG4gTbIOspEN2gAAAAAAAAEAxKVkbiBNAQA8TyRrAwAAAP/Qq/feLoRMKAhS03hEXyvZ2cufWYPEMbCJ11gNb4dTexwOGTCN/TTDU06bd2EC/ruAcQA9Z40NsmjWV5Q+qh3/tsnJKmPAwmv73GlC2XdchCGKIcgAneYkYn1nxclc42yi4Y1BzKwOEWc5rHAoDtHO8Z158P1BYcIQzewkRzk3/oMCADxPJGvEpWRuIE2yDrKRDdpdLg3pAG+sMGPVkT4aVVWfzEAJDCUO0b0tSNLzmAZ8eOsClklwDqLruLBsw4wzb7T9yTzLNV150kEbyNr132skb45POaYSnZs0fExUQpYcK42XAQr/sJdUkkbHsMzr7CvhVCEZ45ywgeHqFC32DOBD4Kl9kO7Tg8tXFgJSmMGempOTvgIRWloOrFAUH2kIZd0oWIyfA7PcwdoHPCf5lE6W7a19/YH2tnYn1cEU0V/1zaGh992XAUiQTkGWoR+bHGUwRBkE/T8BADxPJGvEpWRuIE2yDrKRDdoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/f8AADtPJGvEpWRuIE2yDrKRDdrEpWRuIE2yDrKRDdoAAAAAAAAAAAAAAAAAAAAA/f8AADxPJGvEpWRuIE2yDrKRDdpPghRjQ72p3JS5SjcAAAAAAAAAAAAAAAAAAAAA'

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
