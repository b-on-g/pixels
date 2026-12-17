namespace $ {

	function lot( x: number, y: number, w: number, h: number, time: number, lord = 'a' ): $bog_pixels_lot {
		return { x, y, w, h, time, lord, image: '', link: '', title: '' }
	}

	$mol_test({

		'price starts at hundred and grows every hundred sold blocks'() {
			$mol_assert_equal( $bog_pixels_price( 0 ), 100 )
			$mol_assert_equal( $bog_pixels_price( 99 ), 100 )
			$mol_assert_equal( $bog_pixels_price( 100 ), 101 )
			$mol_assert_equal( $bog_pixels_price( 10000 ), 200 )
		},

		'touching rects do not cross, overlapping do'() {
			const a = { x: 0, y: 0, w: 2, h: 2 }
			$mol_assert_equal( $bog_pixels_cross( a, { x: 2, y: 0, w: 1, h: 1 } ), false )
			$mol_assert_equal( $bog_pixels_cross( a, { x: 0, y: 2, w: 1, h: 1 } ), false )
			$mol_assert_equal( $bog_pixels_cross( a, { x: 1, y: 1, w: 5, h: 5 } ), true )
			$mol_assert_equal( $bog_pixels_cross( a, { x: -1, y: -1, w: 5, h: 5 } ), true )
		},

		'rect outside the field is not free'() {
			$mol_assert_equal( $bog_pixels_free( { x: 99, y: 0, w: 2, h: 1 }, [] ), false )
			$mol_assert_equal( $bog_pixels_free( { x: 0, y: 0, w: 0, h: 1 }, [] ), false )
			$mol_assert_equal( $bog_pixels_free( { x: 99, y: 99, w: 1, h: 1 }, [] ), true )
		},

		'earliest lot wins the crossing and pays the price before it'() {
			const sales = $bog_pixels_settle([
				lot( 1, 1, 2, 2, 30, 'late' ),
				lot( 0, 0, 10, 10, 20, 'first' ),
				lot( 50, 50, 1, 1, 40, 'third' ),
			])
			$mol_assert_equal( sales.map( sale => sale.lord ), [ 'first', 'third' ] )
			$mol_assert_equal( sales.map( sale => sale.price ), [ 100, 101 ] )
		},

		'span of two corners in any order'() {
			$mol_assert_equal( $bog_pixels_span( [ 5, 2 ], [ 3, 4 ] ), { x: 3, y: 2, w: 3, h: 3 } )
		},

	})

}
