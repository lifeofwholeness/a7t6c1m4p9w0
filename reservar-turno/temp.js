        if (startday == 0) {
            if (i != 3) {
                date = date + (dayinepoch * 5);
            } else {
                date = date + (dayinepoch * 2);
            }   
        } else if (startday == 1) {
            if (i != 2) {
                date = date + (dayinepoch * 5);
            } else {
                date = date + (dayinepoch * 2);
            }   
        } else if (startday == 2) {
            if (i != 1) {
                date = date + (dayinepoch * 5);
            } else {
                date = date + (dayinepoch * 2);
            }   
        }

        let expected = 3 - startday;

        if (i == expected) {
            date += dayinepoch * 2;
        } else {
            date += dayinepoch * 5;
        }

        date += (i == (3 - startday)) ? dayinepoch * 2 : dayinepoch * 5;