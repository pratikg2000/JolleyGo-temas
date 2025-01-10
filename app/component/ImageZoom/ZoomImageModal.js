import { View, Text, Modal, TouchableOpacity } from 'react-native'
import React from 'react'
import ImageViewer from 'react-native-image-zoom-viewer'
import { Imp } from '../../BasicImport'

const ZoomImageModal = ({ visible, images, close }) => {
    const imageArr = images.map(item => {
        return {
            url: item.animal_profile_url,
        }
    })
    return (
        <Modal style={{ backgroundColor: '#000' }} visible={visible} transparent={true} onCancel={close}>
            <ImageViewer
                imageUrls={imageArr}
                onCancel={close}
                enableSwipeDown
                renderHeader={() => (
                    <TouchableOpacity onPress={close} style={{ paddingRight: 20, paddingTop: 10, position: 'absolute', right: 0, elevation: 1, zIndex: 1, }}>
                        <Text style={[
                            Imp.GlobalStyle.fontS24, Imp.GlobalStyle.fontSemiBold, { color: '#fff', }]}>
                            ✕ {/* &#x2715; This is Hex code for this icon */}
                        </Text>
                    </TouchableOpacity>
                )}
            />
        </Modal>
    )
}

export default ZoomImageModal;