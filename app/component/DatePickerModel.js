import React, { useState } from 'react'
import { Button } from 'react-native'
import DatePicker from 'react-native-date-picker'

export default ({ date, open, mode, onConfirm, onCancel,minimumDate,maxDate }) => {
    // const [date, setDate] = useState(new Date())

    return (
      <>
        <DatePicker
        maximumDate={maxDate}
          minimumDate={minimumDate}
          modal
          open={open}
          mode={mode}
          date={date}
          onConfirm={onConfirm}
          onCancel={onCancel}
        />
      </>
    );
}