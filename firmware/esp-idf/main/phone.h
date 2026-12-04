#pragma once
#include "controller.h"
bool phone_init(void);
void phone_poll(void); // Called only by the control task (Core 1), the same one that runs vehicle_poll.
