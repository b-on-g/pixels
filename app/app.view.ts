namespace $.$$ {

	const field = $bog_pixels_side * $bog_pixels_block

	export class $bog_pixels_app extends $.$bog_pixels_app {

		@ $mol_mem
		seeded() {
			const pack = $mol_wire_sync( $giper_baza_pack ).from( $mol_base64_decode( $bog_pixels_seed ) ) as $giper_baza_pack
			this.$.$giper_baza_glob.apply_pack( pack )
			return true
		}

		land() {
			this.seeded()
			return this.$.$giper_baza_glob.Land( new $giper_baza_link( $bog_pixels_land ) )
		}

		board() {
			return this.land().Data( $bog_pixels_board )
		}

		auto() {
			this.sales()
		}

		@ $mol_mem
		lots() {

			const land = this.land()
			const units = this.board().Lots()?.units() ?? []
			const lots = [] as $bog_pixels_lot[]

			for( const unit of units ) {
				const val = land.sand_decode( unit ) as Record< string, unknown > | null
				if( !val || typeof val !== 'object' ) continue
				lots.push({
					x: Number( val.x ),
					y: Number( val.y ),
					w: Number( val.w ),
					h: Number( val.h ),
					image: this.web( val.image ),
					link: this.web( val.link ),
					title: String( val.title ?? '' ),
					lord: unit.lord().str,
					time: unit.time(),
				})
			}

			return lots
		}

		web( val: unknown ) {
			const str = String( val ?? '' ).trim()
			return /^https?:\/\//i.test( str ) ? str : ''
		}

		@ $mol_mem
		sales() {
			return $bog_pixels_settle( this.lots() )
		}

		@ $mol_mem
		sold() {
			return this.sales().reduce( ( sum, sale )=> sum + sale.w * sale.h, 0 )
		}

		price() {
			return $bog_pixels_price( this.sold() )
		}

		@ $mol_mem
		stats() {
			const revenue = this.sales().reduce( ( sum, sale )=> sum + sale.price * sale.w * sale.h, 0 )
			const px = this.sold() * $bog_pixels_block ** 2
			return [
				`Продано ${ px.toLocaleString( 'ru' ) } из 1 000 000 пикселей`,
				`выручка ${ revenue.toLocaleString( 'ru' ) } $`,
				`блок 10×10 сейчас стоит ${ this.price() } $`,
			].join( ' · ' )
		}

		@ $mol_mem
		zoom( next?: number ) {
			return next ?? Math.min( 1, Math.max( .25, ( this.$.$mol_window.size().width - 32 ) / field ) )
		}

		zoom_in() {
			this.zoom( Math.min( 8, this.zoom() * 2 ) )
		}

		zoom_out() {
			this.zoom( Math.max( .25, this.zoom() / 2 ) )
		}

		zoom_label() {
			return `${ Math.round( this.zoom() * 100 ) }%`
		}

		canvas_size() {
			return `${ Math.round( field * this.zoom() ) }px`
		}

		@ $mol_mem
		canvas_width() {
			return Math.min( 4096, Math.round( field * this.zoom() * this.$.$mol_dom_context.devicePixelRatio ) )
		}

		canvas_height() {
			return this.canvas_width()
		}

		block_of( event: MouseEvent ) {
			const size = field * this.zoom() / $bog_pixels_side
			const clamp = ( val: number )=> Math.min( $bog_pixels_side - 1, Math.max( 0, Math.floor( val / size ) ) )
			return [ clamp( event.offsetX ), clamp( event.offsetY ) ] as const
		}

		sale_at( block: readonly[ number, number ] | null ) {
			if( !block ) return null
			return this.sales().find( sale => $bog_pixels_cross( sale, { x: block[0], y: block[1], w: 1, h: 1 } ) ) ?? null
		}

		@ $mol_mem
		hover( next?: readonly[ number, number ] | null ) {
			return next ?? null
		}

		hover_event( event: PointerEvent ) {
			const block = this.block_of( event )
			const prev = this.hover()
			if( prev && prev[0] === block[0] && prev[1] === block[1] ) return
			this.hover( block )
		}

		leave_event() {
			this.hover( null )
		}

		@ $mol_mem
		anchor( next?: readonly[ number, number ] | null ) {
			return next ?? null
		}

		@ $mol_mem
		corner( next?: readonly[ number, number ] | null ) {
			return next ?? null
		}

		@ $mol_mem
		current( next?: readonly[ number, number ] | null ) {
			return next ?? null
		}

		@ $mol_mem
		selection() {
			const anchor = this.anchor()
			if( !anchor ) return null
			return $bog_pixels_span( anchor, this.corner() ?? anchor )
		}

		@ $mol_mem
		selection_free() {
			const rect = this.selection()
			return rect ? $bog_pixels_free( rect, this.sales() ) : false
		}

		pick_event( event: PointerEvent ) {

			const block = this.block_of( event )

			if( this.picking() ) {
				if( this.anchor() && !this.corner() ) return this.corner( block )
				this.corner( null )
				return this.anchor( block )
			}

			const sale = this.sale_at( block )
			const shown = this.sale_at( this.current() )
			this.current( block )
			if( !sale?.link ) return
			if( sale === shown || event.pointerType === 'mouse' ) this.$.$mol_dom_context.open( sale.link, '_blank', 'noopener' )

		}

		picking( next?: boolean ) {
			const val = super.picking( next )
			if( next === false ) this.cancel()
			return val
		}

		cancel() {
			this.anchor( null )
			this.corner( null )
		}

		lot_shown() {
			return this.sale_at( this.hover() ) ?? this.sale_at( this.current() )
		}

		lot_title() {
			return this.lot_shown()?.title || 'Без подписи'
		}

		lot_uri() {
			return this.lot_shown()?.link ?? ''
		}

		hint() {
			if( this.picking() ) return 'Тапните первый угол, потом второй: так выделяется прямоугольник свободных блоков'
			return 'Наведите или тапните по блоку, чтобы увидеть подпись. Чтобы купить место, включите «Выбрать блоки»'
		}

		panel() {
			if( this.selection() ) return [ this.Buy_form() ]
			const lot = this.lot_shown()
			if( !lot ) return [ this.Hint() ]
			return lot.link ? [ this.Lot() ] : [ this.Lot_title() ]
		}

		buy_info() {
			const rect = this.selection()
			if( !rect ) return ''
			if( !this.selection_free() ) return 'Часть выбранных блоков уже занята, выберите свободные'
			const blocks = rect.w * rect.h
			const price = this.price()
			return `${ rect.w }×${ rect.h } блоков, ${ ( blocks * 100 ).toLocaleString( 'ru' ) } px × ${ price } $ за блок = ${ ( blocks * price ).toLocaleString( 'ru' ) } $`
		}

		buy_allowed() {
			return this.selection_free() && Boolean( this.web( this.link() ) ) && this.board().can_change()
		}

		buy() {

			const rect = this.selection()
			if( !rect || !this.buy_allowed() ) return

			this.board().Lots( 'auto' )!.add({
				... rect,
				image: this.web( this.image() ),
				link: this.web( this.link() ),
				title: this.caption().trim(),
			})

			this.image( '' )
			this.link( '' )
			this.caption( '' )
			this.picking( false )

		}

		@ $mol_mem_key
		picture( uri: string ) {
			if( !uri ) return null
			try {
				return $mol_wire_sync( $mol_picture ).load( uri ) as HTMLImageElement
			} catch( error ) {
				if( $mol_promise_like( error ) ) $mol_fail_hidden( error )
				return null
			}
		}

		paint() {

			const context = this.Canvas().context()
			const scale = this.canvas_width() / field
			const block = $bog_pixels_block

			context.setTransform( scale, 0, 0, scale, 0, 0 )
			context.fillStyle = '#f4f4f5'
			context.fillRect( 0, 0, field, field )

			const step = field * this.zoom() / $bog_pixels_side >= 5 ? 1 : 10
			context.strokeStyle = '#e4e4e7'
			context.lineWidth = 1 / scale
			context.beginPath()
			for( let i = 0; i <= $bog_pixels_side; i += step ) {
				context.moveTo( i * block, 0 )
				context.lineTo( i * block, field )
				context.moveTo( 0, i * block )
				context.lineTo( field, i * block )
			}
			context.stroke()

			for( const sale of this.sales() ) {
				const image = this.picture( sale.image )
				if( image ) {
					context.drawImage( image, sale.x * block, sale.y * block, sale.w * block, sale.h * block )
				} else {
					context.fillStyle = `hsl( ${ $mol_hash_string( sale.lord ) % 360 } 60% 60% )`
					context.fillRect( sale.x * block, sale.y * block, sale.w * block, sale.h * block )
				}
			}

			const shown = this.lot_shown()
			if( shown ) {
				context.strokeStyle = '#18181b'
				context.lineWidth = 2 / scale
				context.strokeRect( shown.x * block, shown.y * block, shown.w * block, shown.h * block )
			}

			const rect = this.selection()
			if( rect ) {
				context.fillStyle = this.selection_free() ? '#22c55e80' : '#ef444480'
				context.fillRect( rect.x * block, rect.y * block, rect.w * block, rect.h * block )
			}

			return null
		}

	}

}
